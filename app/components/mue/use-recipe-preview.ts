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
import { useI18n } from '@/app/lib/i18n/client';
import { DEFAULT_LOCALE } from '@/app/lib/i18n/locales';
import type { Translate } from '@/app/lib/i18n/translate';

type Answers = Record<string, { data?: unknown; error?: string }>;

const NOWHERE = { language: 'en-GB', timeZone: 'Europe/London' };
const TYPING = 500;

// The kit only words its errors in English
const sayError = (error: unknown, t: Translate) => {
  return error instanceof LoadError && t.locale === DEFAULT_LOCALE
    ? error.message
    : t('widget_preview.unreadable');
};

export function useRecipePreview(recipe: Recipe, sample: WidgetSample | null, openedAt: number) {
  const { t } = useI18n();
  const [chosen, setChosen] = useState<OptionValues>({});
  const [liveFor, setLiveFor] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [now, setNow] = useState(openedAt);

  const options = useMemo(() => readOptions(recipe, chosen), [recipe, chosen]);
  const sources = JSON.stringify(recipe.data ?? {});

  const live = liveFor === sources;
  const needsData = Object.keys(recipe.data ?? {}).length > 0;
  const usesSample = !live && needsData && sample !== null;
  const time = usesSample ? Date.parse(sample.now) : now;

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
            setAnswers((all) => ({ ...all, [url]: { error: sayError(error, t) } }));
          });
      }
    }, TYPING);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [live, wanted, t]);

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
    needsLive: !live && needsData && (stale.length > 0 || !sample),
    fresh:
      live && !loading && !failed && needsData
        ? { now: new Date(now).toISOString(), data }
        : undefined,
  };
}
