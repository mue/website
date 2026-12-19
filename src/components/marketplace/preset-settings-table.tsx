'use client';

import { useState } from 'react';

import { ChevronDown, ChevronUp } from 'lucide-react';

import { Button } from '@/components/ui/button';

type PresetSettingsTableProps = {
  settings: [string, unknown][];
};

const INITIAL_DISPLAY_COUNT = 25;

export function PresetSettingsTable({ settings }: PresetSettingsTableProps) {
  const [showAll, setShowAll] = useState(false);

  const displayedSettings = showAll ? settings : settings.slice(0, INITIAL_DISPLAY_COUNT);
  const hasMore = settings.length > INITIAL_DISPLAY_COUNT;

  const renderValue = (value: unknown) => {
    if (typeof value === 'object') {
      const jsonString = JSON.stringify(value, null, 2);
      return <pre className="whitespace-pre-wrap break-words overflow-hidden">{jsonString}</pre>;
    }

    return <span className="break-all">{String(value)}</span>;
  };

  return (
    <div className="space-y-6">
      <dl className="border-t border-border">
        {displayedSettings.map(([key, value]) => (
          <div
            key={key}
            className="grid gap-x-6 gap-y-1 border-b border-border py-3 sm:grid-cols-[minmax(0,16rem)_minmax(0,1fr)_5rem]"
          >
            <dt className="font-mono text-sm font-semibold break-words text-foreground">{key}</dt>
            <dd className="font-mono text-sm break-words text-muted-foreground">
              {renderValue(value)}
            </dd>
            <dd className="plate-caption capitalize sm:text-right">{typeof value}</dd>
          </div>
        ))}
      </dl>

      {hasMore && (
        <div className="flex justify-center">
          <Button variant="outline" onClick={() => setShowAll(!showAll)} className="h-11 rounded-lg px-6">
            {showAll ? (
              <>
                <ChevronUp className="mr-2 h-4 w-4" />
                Show Less
              </>
            ) : (
              <>
                <ChevronDown className="mr-2 h-4 w-4" />
                Show All ({settings.length - INITIAL_DISPLAY_COUNT} more)
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
