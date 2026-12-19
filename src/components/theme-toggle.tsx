'use client';

import { useEffect, useState } from 'react';

import { Moon, Sun } from 'lucide-react';

import { useTheme } from '@/components/theme-provider';

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { setTheme, theme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-card text-muted-foreground shadow-[0_0_0_1px_var(--border)]"
        aria-label="Toggle theme"
      >
        <Sun className="h-4 w-4" />
      </button>
    );
  }

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <button
      onClick={toggleTheme}
      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-card text-muted-foreground shadow-[0_0_0_1px_var(--border)] transition-[background-color,color,transform] hover:bg-secondary hover:text-foreground active:scale-[0.97]"
      aria-label="Toggle theme"
    >
      {theme !== 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
