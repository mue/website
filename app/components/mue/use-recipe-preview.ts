'use client';

import { useEffect, useMemo, useState } from 'react';

import {
  buildRequests,
  evaluateRecipe,
  loadData,
  LoadError,
  readOptions,
  type OptionValue,
  type OptionValues,
  type Recipe,
} from '@mue/widget-kit/recipe';

import type { WidgetSample } from '@/app/lib/marketplace';

type Answers = Record<string, { data?: unknown; error?: string }>;

const NOWHERE = { language: 'en-GB', timeZone: 'Europe/London' };
const TYPING = 500;

const sayError = (error: unknown) =>
  error instanceof LoadError ? error.message : 'The site could not be read.';

/**
 * Draws a recipe from saved answers. It only contacts the sites in the recipe once `live` is on,
 * so opening a page never does.
 */
export function useRecipePreview(recipe: Recipe, sample: WidgetSample | null, openedAt: number) {
  const [chosen, setChosen] = useState<OptionValues>({});
  const [liveFor, setLiveFor] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [now, setNow] = useState(openedAt);

  const options = useMemo(() => readOptions(recipe, chosen), [recipe, chosen]);
  const sources = JSON.stringify(recipe.data ?? {});
  // Changing an address stops live data, so half-typed ones are never asked for.
  const live = liveFor === sources;
  const needsData = Object.keys(recipe.data ?? {}).length > 0;
  const usesSample = !live && needsData && sample !== null;
  const time = usesSample ? Date.parse(sample.now) : now;

  // The hour decides which address a date gives, so requests stay the same between ticks.
  const hour = Math.floor(time / 3_600_000) * 3_600_000;

  const requests = useMemo(
    () => buildRequests(recipe, { ...NOWHERE, options, now: hour }),
    [recipe, options, hour],
  );

  const usualRequests = useMemo(
    () => buildRequests(recipe, { ...NOWHERE, now: hour }),
    [recipe, hour],
  );

  const addresses = requests.flatMap((request) => ('url' in request ? [request.url] : []));
  const wanted = addresses.join('\n');

  useEffect(() => {
    if (!live || !wanted) return;

    const controller = new AbortController();

    const timer = setTimeout(() => {
      for (const url of wanted.split('\n')) {
        loadData(url, { signal: controller.signal })
          .then((data) => setAnswers((all) => ({ ...all, [url]: { data } })))
          .catch((error: unknown) => {
            if (controller.signal.aborted) return;
            setAnswers((all) => ({ ...all, [url]: { error: sayError(error) } }));
          });
      }
    }, TYPING);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [live, wanted]);

  const data: Record<string, unknown> = {};
  const stale: string[] = [];

  requests.forEach((request, index) => {
    const usual = usualRequests[index];

    if (live) {
      if ('url' in request) data[request.name] = answers[request.url]?.data;
    } else if ('url' in request && usual && 'url' in usual && request.url === usual.url) {
      data[request.name] = sample?.data[request.name];
    } else {
      stale.push(request.name);
    }
  });

  const failed = live
    ? addresses.map((url) => answers[url]?.error).find((error) => error !== undefined)
    : undefined;

  const loading = live && addresses.some((url) => !answers[url]);
  const here = live ? { language: navigator.language } : NOWHERE;
  const drawn = evaluateRecipe(recipe, { ...here, options, data, now: time });

  return {
    ...drawn,
    options,
    setOption: (key: string, value: OptionValue) =>
      setChosen((before) => ({ ...before, [key]: value })),
    live,
    goLive: () => {
      setNow(Date.now());
      setAnswers((all) => Object.fromEntries(Object.entries(all).filter(([, one]) => !one.error)));
      setLiveFor(sources);
    },
    loading,
    failed,
    needsData,
    /** Whether an option now needs answers that weren't saved. */
    needsLive: !live && needsData && (stale.length > 0 || !sample),
    /** The live answers, once every address has given one. */
    fresh:
      live && !loading && !failed && needsData
        ? { now: new Date(now).toISOString(), data }
        : undefined,
  };
}
