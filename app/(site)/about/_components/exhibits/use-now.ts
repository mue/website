import { useEffect, useState } from 'react';

const OPENING = { hours: 10, minutes: 41, seconds: 0 };

export function useNow(running: boolean) {
  const [now, setNow] = useState(OPENING);

  useEffect(() => {
    const read = () => {
      const date = new Date();
      setNow({ hours: date.getHours(), minutes: date.getMinutes(), seconds: date.getSeconds() });
    };

    const first = setTimeout(read);
    const timer = running ? setInterval(read, 1000) : undefined;

    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [running]);

  return now;
}

export type Now = ReturnType<typeof useNow>;

export const two = (value: number) => String(value).padStart(2, '0');
export const partOfDay = ({ hours }: Now) => (hours < 12 ? 0 : hours < 18 ? 1 : 2);

export const greeting = (now: Now) =>
  ['Good Morning', 'Good Afternoon', 'Good Evening'][partOfDay(now)];

export const twelveHours = ({ hours, minutes }: Now) => ({
  time: `${two(hours % 12 || 12)}:${two(minutes)}`,
  half: hours < 12 ? 'AM' : 'PM',
});
