import type { Setup } from '@mue/widget-kit/setup';
import { UserRound } from 'lucide-react';
import type { ReactNode } from 'react';

import {
  BUTTONS,
  looksOf,
  partsOf,
  widgetContent,
  widgetTitle,
  type PackNames,
} from '@/app/lib/setup-words';

const Heading = ({ children }: { children: ReactNode }) => (
  <h3 className="mb-3 text-base font-bold text-foreground">{children}</h3>
);

const list = 'divide-y divide-border rounded-xl bg-card ring-1 ring-border';
const MOST_SHOWN = 6;

type SetupContentsProps = {
  setup: Setup;
  names?: PackNames;
  /** Says whose words the content is, such as "Added by the person who shared it". */
  contentNote?: string;
};

/** What is in a setup, in words. */
export function SetupContents({ setup, names = {}, contentNote }: SetupContentsProps) {
  const parts = partsOf(setup.widgets);
  const buttons = parts.filter(({ widget }) => BUTTONS.includes(widget.type));
  const widgets = parts.filter(({ widget }) => !BUTTONS.includes(widget.type));
  const looks = looksOf(setup);
  const packs = setup.packs ?? [];

  return (
    <div className="grid gap-8">
      {parts.length > 0 && (
        <section>
          <Heading>Widgets</Heading>
          <ul role="list" className={list}>
            {widgets.map(({ widget, group }, index) => {
              const content = widgetContent(widget);
              const hidden = content.length - MOST_SHOWN;

              return (
                <li key={index} className="px-4 py-3 text-sm">
                  <span className="font-medium text-foreground">{widgetTitle(widget, names)}</span>
                  {group && <span className="text-muted-foreground"> in {group}</span>}

                  {content.length > 0 && (
                    <span className="mt-1 flex gap-1.5 text-muted-foreground">
                      {contentNote && (
                        <UserRound
                          role="img"
                          aria-label={contentNote}
                          className="mt-0.5 size-3.5 shrink-0 text-brand-ink"
                        />
                      )}
                      <span className="min-w-0 wrap-anywhere">
                        {content.slice(0, MOST_SHOWN).join(', ')}
                        {hidden > 0 && ` and ${hidden} more`}
                      </span>
                    </span>
                  )}
                </li>
              );
            })}

            {buttons.length > 0 && (
              <li className="px-4 py-3 text-sm text-muted-foreground">
                {buttons.map(({ widget }) => widgetTitle(widget)).join(', ')}
              </li>
            )}
          </ul>

          {contentNote && parts.some(({ widget }) => widgetContent(widget).length > 0) && (
            <p className="mt-3 flex gap-1.5 text-sm text-muted-foreground">
              <UserRound aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-ink" />
              {contentNote}
            </p>
          )}
        </section>
      )}

      {looks.length > 0 && (
        <section>
          <Heading>Looks</Heading>
          <dl className={list}>
            {looks.map(([name, value]) => (
              <div key={name} className="flex justify-between gap-4 px-4 py-2.5 text-sm">
                <dt className="text-muted-foreground">{name}</dt>
                <dd className="m-0 text-end font-medium text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {packs.length > 0 && (
        <section>
          <Heading>Packs</Heading>
          <ul role="list" className={list}>
            {packs.map((id) => (
              <li key={id} className="px-4 py-3 text-sm font-medium text-foreground">
                {names[id] ?? 'A pack from the marketplace'}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
