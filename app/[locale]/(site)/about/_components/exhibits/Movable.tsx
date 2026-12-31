'use client';

import { type KeyboardEvent, type PointerEvent, type ReactNode, useRef, useState } from 'react';
import { useI18n } from '@/app/lib/i18n/client';

const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-2, 0],
  ArrowRight: [2, 0],
  ArrowUp: [0, -3],
  ArrowDown: [0, 3],
};

const within = (value: number, most: number) => Math.min(Math.max(value, 0), most);

type MovableProps = { label: string; start: [x: number, y: number]; children: ReactNode };

export function Movable({ label, start, children }: MovableProps) {
  const { t } = useI18n();
  const [[x, y], setPlace] = useState(start);
  const grip = useRef({ x: 0, y: 0 });

  const place = (element: HTMLElement, left: number, top: number) => {
    const stage = element.offsetParent!.getBoundingClientRect();
    const box = element.getBoundingClientRect();

    setPlace([
      within(left, 100 - (box.width / stage.width) * 100),
      within(top, 100 - (box.height / stage.height) * 100),
    ]);
  };

  const pickUp = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();

    grip.current = { x: event.clientX - box.left, y: event.clientY - box.top };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const drag = (event: PointerEvent<HTMLDivElement>) => {
    const element = event.currentTarget;
    if (!element.hasPointerCapture(event.pointerId)) return;

    const stage = element.offsetParent!.getBoundingClientRect();

    place(
      element,
      ((event.clientX - grip.current.x - stage.left) / stage.width) * 100,
      ((event.clientY - grip.current.y - stage.top) / stage.height) * 100,
    );
  };

  const nudge = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = ARROWS[event.key];
    if (!step) return;

    event.preventDefault();
    place(event.currentTarget, x + step[0], y + step[1]);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={t('about.exhibits.movable', { label })}
      onPointerDown={pickUp}
      onPointerMove={drag}
      onKeyDown={nudge}
      style={{ left: `${x}%`, top: `${y}%` }}
      className="group/move absolute cursor-grab touch-none p-[1em] outline-none select-none active:cursor-grabbing"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-[0.4em] border-2 border-dashed border-white/45 transition-colors group-hover/move:border-solid group-hover/move:border-brand group-focus-visible/move:border-solid group-focus-visible/move:border-brand"
      />
      {children}
    </div>
  );
}
