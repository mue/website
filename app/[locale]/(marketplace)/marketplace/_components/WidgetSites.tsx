import { Say } from '@/app/lib/words/Say';
import { Database, Image as ImageIcon, WifiOff } from 'lucide-react';

import { imageSitesOf, sitesOf, type Recipe } from '@mue/widget-kit/recipe';

function kindOf(data: boolean, pictures: boolean) {
  if (data && pictures) {
    return 'both';
  }

  return pictures ? 'pictures' : 'data';
}

export function WidgetSites({ recipe }: { recipe: Recipe }) {
  const pictures = imageSitesOf(recipe);
  const data = sitesOf({ ...recipe, images: [], view: [] });
  const sites = sitesOf(recipe);

  return (
    <section>
      <h2 className="mb-6 border-b border-border pb-4 text-2xl font-bold embed:mb-4 embed:pb-3 embed:text-[17px] text-foreground">
        <Say id="discover.item.sites.title" />
      </h2>

      {sites.length === 0 ? (
        <p className="flex gap-2.5 text-muted-foreground">
          <WifiOff aria-hidden className="mt-1 size-4 shrink-0" />
          <Say id="discover.item.sites.none" />
        </p>
      ) : (
        <>
          <ul role="list" className="divide-y divide-border rounded-xl bg-card ring-1 ring-border">
            {sites.map((site) => {
              const isPicture = pictures.includes(site);
              const Icon = isPicture && !data.includes(site) ? ImageIcon : Database;

              return (
                <li key={site} className="flex items-center gap-3 px-4 py-3 text-sm">
                  <Icon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                  <span className="min-w-0 flex-1 font-medium wrap-anywhere text-foreground">
                    {site}
                  </span>
                  <span className="text-muted-foreground">
                    <Say id={`discover.item.sites.${kindOf(data.includes(site), isPicture)}`} />
                  </span>
                </li>
              );
            })}
          </ul>

          <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
            <Say id="discover.item.sites.note" values={{ count: sites.length }} />
          </p>
        </>
      )}
    </section>
  );
}
