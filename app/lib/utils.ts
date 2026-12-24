export { cn } from 'cn';

export function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-GB', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
