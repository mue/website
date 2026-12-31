'use client';

import Logo from './Logo';

import Link from '@/app/components/Link';

import { glideStyles, Trail, useGlide } from '@mue/ui/motion';
import {
  Download,
  Menu,
  X,
  ArrowUpRight,
  BookOpen,
  Package,
  Code2,
  LayoutGrid,
  Palette,
} from 'lucide-react';

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/app/components/ui/NavigationMenu';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/app/components/ui/Sheet';

import { Button } from './ui/Button';

import { GitHubIcon } from '@/app/components/BrandIcons';
import { cn } from '@/app/lib/utils';
import { useI18n, usePlainPathname } from '@/app/lib/i18n/client';

const docsQuickLinks = [
  { id: 'introduction', href: '/docs/introduction', icon: BookOpen },
  { id: 'marketplace', href: '/docs/marketplace/introduction', icon: Package },
  { id: 'api', href: '/docs/api/introduction', icon: Code2 },
  { id: 'design', href: '/docs/design', icon: Palette },
] as const;

export default function Navbar() {
  const { t } = useI18n();
  const pathname = usePlainPathname();
  const glide = useGlide();
  const isDocsActive = pathname.startsWith('/docs');

  const quickLinks = docsQuickLinks.map(({ id, href, icon }) => ({
    title: t(`nav.${id}`),
    description: t(`nav.${id}_description`),
    href,
    icon,
  }));

  const navLinks = (['marketplace', 'showcase', 'blog', 'about', 'contact'] as const).map((id) => ({
    href: `/${id}`,
    label: t(`nav.${id}`),
    isActive: pathname.startsWith(`/${id}`),
  }));

  const activeMark = (
    <span
      ref={glide}
      aria-hidden
      data-glide
      className={cn(
        glideStyles,
        'inset-0 -z-1 rounded-(--radius-control) bg-foreground/[0.06] dark:bg-foreground/[0.1]',
      )}
    />
  );

  return (
    <nav className="flex h-16 w-full items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-12 xl:gap-36">
      <div className="flex shrink-0 items-center lg:justify-self-end">
        <Link
          href="/"
          className="group flex shrink-0 cursor-pointer items-center gap-2.5"
          aria-label={t('common.home')}
        >
          <Logo width={100} height={100} className="h-9 w-9" />
          <span className="font-display text-[1.375rem] leading-none" aria-hidden="true">
            Mue
          </span>
        </Link>
      </div>

      <div className="hidden lg:flex">
        <NavigationMenu viewport={false} className="isolate" aria-label={t('nav.main')}>
          <Trail
            item='[data-slot="navigation-menu-item"]'
            className="rounded-(--radius-control) bg-foreground/[0.04] dark:bg-foreground/[0.06]"
          />

          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger data-active={isDocsActive ? 'true' : undefined}>
                {isDocsActive && activeMark}
                {t('nav.docs')}
              </NavigationMenuTrigger>
              <NavigationMenuContent className="group-data-[viewport=false]/navigation-menu:rounded-xl group-data-[viewport=false]/navigation-menu:border-0 group-data-[viewport=false]/navigation-menu:shadow-[0_0_0_1px_var(--border),0_12px_32px_-12px_rgba(0,0,0,0.35)]">
                <ul className="flex w-64 flex-col gap-0.5 p-1">
                  {[
                    {
                      title: t('nav.all_docs'),
                      href: '/docs',
                      description: t('nav.all_docs_description'),
                      icon: LayoutGrid,
                    },
                    ...quickLinks,
                  ].map((item) => {
                    const isActive =
                      item.href === '/docs' ? pathname === '/docs' : pathname.startsWith(item.href);
                    const Icon = item.icon;
                    return (
                      <li key={item.href}>
                        <NavigationMenuLink asChild active={isActive}>
                          <Link
                            href={item.href}
                            className={cn(
                              'flex flex-row items-center gap-3 rounded-lg px-2.5 py-2 transition-colors hover:bg-foreground/[0.05] data-[active=true]:bg-foreground/[0.06] dark:hover:bg-foreground/[0.08]',
                            )}
                          >
                            <Icon
                              className={cn(
                                'h-4 w-4 shrink-0 text-muted-foreground',
                                isActive && 'text-brand-ink',
                              )}
                            />
                            <span className="min-w-0">
                              <span className="block text-sm font-medium leading-tight">
                                {item.title}
                              </span>
                              <span className="block truncate text-xs text-muted-foreground">
                                {item.description}
                              </span>
                            </span>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    );
                  })}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {navLinks.map(({ href, label, isActive }) => (
              <NavigationMenuItem key={href}>
                <NavigationMenuLink
                  asChild
                  className={navigationMenuTriggerStyle()}
                  active={isActive}
                >
                  <Link href={href}>
                    {isActive && activeMark}
                    {label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>

      <div className="flex shrink-0 items-center justify-end gap-2 lg:justify-start lg:justify-self-start">
        <Button className="hidden lg:inline-flex" asChild>
          <Link href="/download">
            <Download className="h-4 w-4" /> {t('nav.download')}
          </Link>
        </Button>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden">
              <Menu className="h-4 w-4" />
              <span className="sr-only">{t('nav.open')}</span>
            </Button>
          </SheetTrigger>

          <SheetContent
            side="top"
            aria-describedby={undefined}
            className="flex h-dvh flex-col gap-0 border-0 p-0 shadow-none [--tw-enter-translate-y:0]! [--tw-exit-translate-y:0]! [&>[data-slot='sheet-close']]:hidden"
          >
            <SheetHeader className="flex h-16 shrink-0 flex-row items-center justify-between gap-0 border-b border-border px-6">
              <SheetClose asChild>
                <Link href="/" className="flex items-center gap-2.5" aria-label={t('common.home')}>
                  <Logo width={100} height={100} className="h-9 w-9" />
                  <SheetTitle className="font-display text-[1.375rem] leading-none font-bold">
                    Mue
                  </SheetTitle>
                </Link>
              </SheetClose>

              <SheetClose asChild>
                <Button variant="outline" size="icon">
                  <X className="h-4 w-4" />
                  <span className="sr-only">{t('nav.close')}</span>
                </Button>
              </SheetClose>
            </SheetHeader>

            <nav className="flex flex-1 flex-col overflow-y-auto px-6 pt-4">
              {[{ href: '/docs', label: t('nav.docs'), isActive: isDocsActive }, ...navLinks].map(
                ({ href, label, isActive }) => (
                  <div key={href} className="border-b border-border py-1 last:border-b-0">
                    <SheetClose asChild>
                      <Link
                        href={href}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'group flex items-center justify-between py-3 font-display text-[2rem] leading-none transition-colors',
                          isActive ? 'text-brand-ink' : 'text-foreground hover:text-brand-ink',
                        )}
                      >
                        {label}
                        <ArrowUpRight
                          className={cn(
                            'h-5 w-5 transition-all duration-300',
                            isActive
                              ? 'opacity-100'
                              : 'text-muted-foreground opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100',
                          )}
                        />
                      </Link>
                    </SheetClose>

                    {href === '/docs' && (
                      <div className="-mt-1 flex flex-wrap gap-1.5 pb-3">
                        {quickLinks.map(({ title, href: docHref, icon: Icon }) => (
                          <SheetClose asChild key={docHref}>
                            <Link
                              href={docHref}
                              className={cn(
                                'inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm transition-colors hover:bg-foreground/[0.05]',
                                pathname.startsWith(docHref)
                                  ? 'border-brand-ink/40 text-brand-ink'
                                  : 'text-muted-foreground hover:text-foreground',
                              )}
                            >
                              <Icon className="h-3.5 w-3.5" />
                              {title}
                            </Link>
                          </SheetClose>
                        ))}
                      </div>
                    )}
                  </div>
                ),
              )}
            </nav>

            <div className="grid shrink-0 grid-cols-2 gap-2 px-6 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <SheetClose asChild>
                <Button size="lg" asChild>
                  <Link href="/download">
                    <Download className="h-4 w-4" /> {t('nav.download')}
                  </Link>
                </Button>
              </SheetClose>

              <SheetClose asChild>
                <Button variant="outline" size="lg" asChild>
                  <a href="https://github.com/mue/mue" target="_blank" rel="noreferrer">
                    <GitHubIcon className="h-4 w-4" /> GitHub
                  </a>
                </Button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
