import type { ReactNode } from 'react';

import '@/app/[locale]/(content)/_components/prose.css';
import '@/app/[locale]/(content)/blog/blog.css';

export default function BlogLayout({ children }: { children: ReactNode }) {
  return children;
}
