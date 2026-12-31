'use client';

import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

import { crossFade } from '@mue/ui/motion';
import { Moon, Sun } from 'lucide-react';

import { useTheme } from '@/app/components/ThemeProvider';
import { useI18n } from '@/app/lib/i18n/client';

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { setTheme, theme } = useTheme();
  const { t } = useI18n();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        data-js-only
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-card text-muted-foreground shadow-[0_0_0_1px_var(--border)]"
        aria-label={t('common.toggle_theme')}
      >
        <Sun className="h-4 w-4" />
      </button>
    );
  }

  const toggleTheme = () => {
    crossFade(() => flushSync(() => setTheme(theme === 'dark' ? 'light' : 'dark')));
  };

  return (
    <button
      data-js-only
      onClick={toggleTheme}
      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-card text-muted-foreground shadow-[0_0_0_1px_var(--border)] transition-[background-color,color,transform] hover:bg-secondary hover:text-foreground active:scale-[0.97]"
      aria-label={t('common.toggle_theme')}
    >
      {theme !== 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
