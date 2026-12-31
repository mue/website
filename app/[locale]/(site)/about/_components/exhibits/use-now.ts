import { useEffect, useState } from 'react';

const OPENING = { hours: 10, minutes: 41, seconds: 0 };

export function useNow() {
  const [now, setNow] = useState(OPENING);

  useEffect(() => {
    const read = () => {
      const date = new Date();
      setNow({ hours: date.getHours(), minutes: date.getMinutes(), seconds: date.getSeconds() });
    };

    const first = setTimeout(read);
    const timer = setInterval(read, 1000);

    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  return now;
}

export type Now = ReturnType<typeof useNow>;

export const two = (value: number) => String(value).padStart(2, '0');
export const partOfDay = ({ hours }: Now) => (hours < 12 ? 0 : hours < 18 ? 1 : 2);

const GREETINGS = ['morning', 'afternoon', 'evening'] as const;

export const greetingKey = (now: Now) => `about.exhibits.${GREETINGS[partOfDay(now)]!}` as const;

export const twelveHours = ({ hours, minutes }: Now) => ({
  time: `${two(hours % 12 || 12)}:${two(minutes)}`,
  half: hours < 12 ? 'AM' : 'PM',
});
