import React from 'react';

import Logo from './logo';

import { Link, useLocation } from '@tanstack/react-router';

import { Download, Menu, BookOpen, Package, Code2, LayoutGrid } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

import { Button } from './ui/button';

import { cn } from '@/lib/utils';

const docsQuickLinks: {
  title: string;
  href: string;
  description: string;
  icon: React.ElementType;
}[] = [
  {
    title: 'Introduction',
    href: '/docs/introduction',
    description: 'Core concepts and setup',
    icon: BookOpen,
  },
  {
    title: 'Marketplace',
    href: '/docs/marketplace/introduction',
    description: 'Packs, presets and publishing',
    icon: Package,
  },
  {
    title: 'API',
    href: '/docs/api/introduction',
    description: 'REST API reference',
    icon: Code2,
  },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const isDocsActive = pathname.startsWith('/docs');

  const navLinks = [
    {
      href: '/marketplace',
      label: 'Marketplace',
      isActive: pathname.startsWith('/marketplace'),
    },
    {
      href: '/showcase',
      label: 'Showcase',
      isActive: pathname.startsWith('/showcase'),
    },
    {
      href: '/blog',
      label: 'Blog',
      isActive: pathname.startsWith('/blog'),
    },
    {
      href: '/contact',
      label: 'Contact',
      isActive: pathname.startsWith('/contact'),
    },
  ];

  return (
    <nav className="flex h-16 w-full items-center gap-6">
      <div className="flex flex-1 items-center">
        <Link
          to="/"
          search={{}}
          className="group flex shrink-0 cursor-pointer items-center gap-2.5"
          aria-label="Mue home"
        >
          <Logo
            width={100}
            height={100}
            className="h-9 w-9 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-12"
          />
          <span className="font-display text-[1.375rem] leading-none" aria-hidden="true">
            Mue
          </span>
        </Link>
      </div>

      <div className="hidden lg:flex">
        <NavigationMenu viewport={false}>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger data-active={isDocsActive ? 'true' : undefined}>
                Docs
              </NavigationMenuTrigger>
              <NavigationMenuContent className="group-data-[viewport=false]/navigation-menu:rounded-xl group-data-[viewport=false]/navigation-menu:border-0 group-data-[viewport=false]/navigation-menu:shadow-[0_0_0_1px_var(--border),0_12px_32px_-12px_rgba(0,0,0,0.35)]">
                <ul className="flex w-64 flex-col gap-0.5 p-1">
                  {[
                    {
                      title: 'All docs',
                      href: '/docs',
                      description: 'Browse everything',
                      icon: LayoutGrid,
                    },
                    ...docsQuickLinks,
                  ].map((item) => {
                    const isActive =
                      item.href === '/docs' ? pathname === '/docs' : pathname.startsWith(item.href);
                    const Icon = item.icon;
                    return (
                      <li key={item.title}>
                        <NavigationMenuLink asChild active={isActive}>
                          <Link
                            to={item.href}
                            search={{}}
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
                  <Link to={href} search={{}}>
                    {label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>

      <div className="flex flex-1 items-center justify-end gap-2">
        <Button variant="brand" className="hidden lg:inline-flex" asChild>
          <Link to="/download" search={{}}>
            <Download className="mr-2 h-4 w-4" /> Download
          </Link>
        </Button>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden">
              <Menu className="h-4 w-4" />
              <span className="sr-only">Open navigation menu</span>
            </Button>
          </SheetTrigger>

          <SheetContent
            side="right"
            className="flex flex-col gap-0 p-0 [&>[data-slot='sheet-close']]:top-[10px] [&>[data-slot='sheet-close']]:right-[10px] [&>[data-slot='sheet-close']]:flex [&>[data-slot='sheet-close']]:items-center [&>[data-slot='sheet-close']]:justify-center [&>[data-slot='sheet-close']]:h-9 [&>[data-slot='sheet-close']]:w-9 [&>[data-slot='sheet-close']]:rounded-lg [&>[data-slot='sheet-close']]:border [&>[data-slot='sheet-close']]:border-foreground/20 [&>[data-slot='sheet-close']]:opacity-100 [&>[data-slot='sheet-close']_svg]:size-4"
          >
            <SheetHeader className="relative flex flex-row items-center border-b border-border px-4 py-3">
              <SheetClose asChild>
                <Link to="/" search={{}} aria-label="Mue home">
                  <Logo width={100} height={100} className="h-8 w-8" />
                </Link>
              </SheetClose>

              <SheetTitle className="font-display absolute left-1/2 -translate-x-1/2 text-lg">
                Mue
              </SheetTitle>
            </SheetHeader>

            <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-3 py-3">
              <SheetClose asChild>
                <Link
                  to="/docs"
                  search={{}}
                  aria-current={isDocsActive ? 'page' : undefined}
                  className={cn(
                    'flex items-center rounded-sm px-3 py-2.5 text-base font-medium transition-colors hover:bg-muted',
                    isDocsActive
                      ? 'bg-muted font-semibold text-foreground'
                      : 'text-foreground/70 hover:text-foreground',
                  )}
                >
                  Docs
                </Link>
              </SheetClose>

              {navLinks.map(({ href, label, isActive }) => (
                <SheetClose asChild key={href}>
                  <Link
                    to={href}
                    search={{}}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'flex items-center rounded-sm px-3 py-2.5 text-base font-medium transition-colors hover:bg-muted',
                      isActive
                        ? 'bg-muted font-semibold text-foreground'
                        : 'text-foreground/70 hover:text-foreground',
                    )}
                  >
                    {label}
                  </Link>
                </SheetClose>
              ))}
            </nav>

            <div className="flex flex-col gap-2 border-t border-border px-3 py-3">
              <SheetClose asChild>
                <Button variant="brand" className="w-full" size="sm" asChild>
                  <Link to="/download" search={{}}>
                    <Download className="h-4 w-4" /> Download
                  </Link>
                </Button>
              </SheetClose>

              <SheetClose asChild>
                <Button className="w-full" variant="outline" size="sm" asChild>
                  <a href="https://github.com/mue/mue" target="_blank" rel="noreferrer">
                    <FaGithub className="h-4 w-4" /> GitHub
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
