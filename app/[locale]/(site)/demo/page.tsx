import { DemoPage } from './DemoPage';
import { localizedMetadata } from '@/app/lib/i18n/metadata';

export function generateMetadata() {
  return localizedMetadata('/demo', (t) => ({
    title: t('demo.meta.title'),
    description: t('demo.meta.description'),
  }));
}

export default function Page() {
  return <DemoPage />;
}
