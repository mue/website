'use client';

import { useWords } from '@/app/lib/words/use-words';
import { useState } from 'react';

import { ChevronDown, ChevronUp } from 'lucide-react';

import { Button } from '@/app/components/ui/Button';

type Quote = {
  quote: string;
  author?: string;
};

type QuotesTableProps = {
  quotes: Quote[];
};

const INITIAL_DISPLAY_COUNT = 25;

export function QuotesTable({ quotes }: QuotesTableProps) {
  const [showAll, setShowAll] = useState(false);

  const { say } = useWords();

  const displayedQuotes = showAll ? quotes : quotes.slice(0, INITIAL_DISPLAY_COUNT);
  const hasMore = quotes.length > INITIAL_DISPLAY_COUNT;

  return (
    <div className="space-y-6">
      <ol className="max-w-3xl space-y-7">
        {displayedQuotes.map((quote, index) => (
          <li key={index} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4">
            <span className="pt-1 text-sm text-muted-foreground tabular">{index + 1}</span>
            <figure>
              <blockquote className="text-base leading-relaxed text-foreground break-words">
                “{quote.quote}”
              </blockquote>
              {quote.author && (
                <figcaption className="mt-1.5 text-sm text-muted-foreground break-words">
                  — {quote.author}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ol>

      {hasMore && (
        <div className="flex justify-center">
          <Button variant="outline" onClick={() => setShowAll(!showAll)}>
            {showAll ? (
              <>
                <ChevronUp className="h-4 w-4" />
                {say('discover.item.show_less')}
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4" />
                {say('discover.item.show_more', { count: quotes.length - INITIAL_DISPLAY_COUNT })}
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
