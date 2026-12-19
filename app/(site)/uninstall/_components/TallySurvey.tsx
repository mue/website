'use client';

import Script from 'next/script';

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

const TALLY_SRC =
  'https://tally.so/embed/nPpGd1?hideTitle=1&transparentBackground=1&dynamicHeight=1';

/** Tally's embed script sets the iframe src and resizes it to the form's height. */
export function TallySurvey() {
  return (
    <>
      <iframe
        data-tally-src={TALLY_SRC}
        loading="lazy"
        width="100%"
        height="660"
        title="Thank you for using Mue."
        className="block border-0"
      />
      <Script
        src="https://tally.so/widgets/embed.js"
        strategy="lazyOnload"
        onReady={() => window.Tally?.loadEmbeds()}
        onError={() => {
          // Script blocked: load the form at its fixed height instead.
          document
            .querySelectorAll<HTMLIFrameElement>('iframe[data-tally-src]:not([src])')
            .forEach((el) => (el.src = el.dataset.tallySrc!));
        }}
      />
    </>
  );
}
