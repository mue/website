import { permanentRedirect } from 'next/navigation';

export function GET() {
  permanentRedirect('/showcase?view=photography');
}
