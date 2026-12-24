import { Database, Image as ImageIcon, WifiOff } from 'lucide-react';

import { imageSitesOf, sitesOf, type Recipe } from '@mue/widget-kit/recipe';

/** The sites a custom widget contacts once somebody adds it. */
export function WidgetSites({ recipe }: { recipe: Recipe }) {
  const pictures = imageSitesOf(recipe);
  const data = sitesOf({ ...recipe, images: [], view: [] });
  const sites = sitesOf(recipe);

  return (
    <section>
      <h2 className="mb-6 border-b border-border pb-4 text-2xl font-bold embed:mb-4 embed:pb-3 embed:text-[17px] text-foreground">
        Sites it contacts
      </h2>

      {sites.length === 0 ? (
        <p className="flex gap-2.5 text-muted-foreground">
          <WifiOff aria-hidden className="mt-1 size-4 shrink-0" />
          None. It works without the internet.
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
                    {[data.includes(site) && 'Data', isPicture && 'Pictures']
                      .filter(Boolean)
                      .join(' and ')}
                  </span>
                </li>
              );
            })}
          </ul>

          <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
            Your browser asks {sites.length === 1 ? 'this site' : 'these sites'} directly, and only
            after you add the widget. {sites.length === 1 ? 'It sees' : 'They see'} what any site
            you visit does, such as your IP address, and the options you pick. Nothing goes through
            Mue.
          </p>
        </>
      )}
    </section>
  );
}
