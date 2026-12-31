export { cn } from 'cn';

export function formatDate(dateString: string, locale = 'en-GB') {
  return new Date(dateString).toLocaleDateString(locale, {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
