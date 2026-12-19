'use client';

import Script from 'next/script';

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

/**
 * Tally form embed. Tally's widget script reads data-tally-src, loads the form and
 * resizes the iframe to fit each step, so the thank-you screen doesn't leave a gap.
 */
export function TallyEmbed({ src, title }: { src: string; title: string }) {
  return (
    <>
      <iframe
        data-tally-src={src}
        loading="lazy"
        width="100%"
        height="520"
        title={title}
        className="block w-full border-0"
      />
      <Script
        src="https://tally.so/widgets/embed.js"
        strategy="afterInteractive"
        onReady={() => window.Tally?.loadEmbeds()}
      />
    </>
  );
}
