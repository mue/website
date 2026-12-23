'use client';

import { useState, type ReactNode } from 'react';

import { Button, IconButton } from '@mue/ui/button';
import { Chip } from '@mue/ui/chip';
import { Dialog } from '@mue/ui/dialog';
import { Menu } from '@mue/ui/menu';
import { PanelRows } from '@mue/ui/panel';
import { Segmented } from '@mue/ui/segmented';
import { Select } from '@mue/ui/select';
import { Tooltip, TooltipProvider } from '@mue/ui/tooltip';
import { EllipsisIcon, MonitorIcon, MoonIcon, RotateCcwIcon, SunIcon } from 'lucide-react';

const themes = [
  { value: 'light', label: 'Light', icon: <SunIcon /> },
  { value: 'dark', label: 'Dark', icon: <MoonIcon /> },
  { value: 'system', label: 'System', icon: <MonitorIcon /> },
];

const intervals = [
  { value: 'tab', label: 'New tab' },
  { value: 'minute', label: 'Minute' },
  { value: 'half-hour', label: 'Half hour' },
  { value: 'hour', label: 'Hour' },
  { value: 'day', label: 'Day' },
  { value: 'month', label: 'Month' },
];

const topics = ['Cities', 'Forests', 'Mountains', 'Water'];

const defaults = { theme: 'system', interval: 'tab', topics: ['Mountains', 'Water'] };

function Row({
  name,
  description,
  children,
}: {
  name: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <div className="min-w-0">
        <p className="font-medium">{name}</p>
        {description && (
          <p className="text-(length:--text-label) text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </div>
  );
}

/** A page of settings made only from the package's components. Nothing here is saved. */
export function SettingsExample() {
  const [settings, setSettings] = useState(defaults);
  const [resetting, setResetting] = useState(false);

  const update = (change: Partial<typeof defaults>) => setSettings({ ...settings, ...change });
  const close = () => setResetting(false);

  const reset = () => {
    setSettings(defaults);
    close();
  };

  return (
    <section aria-label="Example settings">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-(length:--text-heading) font-semibold">Background</h2>
        <Menu
          trigger={
            <IconButton label="More" variant="ghost" size="sm">
              <EllipsisIcon />
            </IconButton>
          }
          items={[
            {
              label: 'Reset',
              icon: <RotateCcwIcon />,
              destructive: true,
              onSelect: () => setResetting(true),
            },
          ]}
        />
      </div>

      <PanelRows>
        <Row name="Theme">
          <Segmented
            label="Theme"
            value={settings.theme}
            options={themes}
            onChange={(theme) => update({ theme })}
          />
        </Row>

        <Row name="Change photo every" description="Pick New tab for a fresh one each time.">
          <div className="flex items-center gap-1">
            {settings.interval !== defaults.interval && (
              <TooltipProvider delayDuration={300}>
                <Tooltip label="Reset">
                  <IconButton
                    label="Reset how often the photo changes"
                    variant="ghost"
                    onClick={() => update({ interval: defaults.interval })}
                  >
                    <RotateCcwIcon />
                  </IconButton>
                </Tooltip>
              </TooltipProvider>
            )}
            <Select
              label="Change photo every"
              value={settings.interval}
              options={intervals}
              onChange={(interval) => update({ interval })}
              className="w-36"
            />
          </div>
        </Row>

        <Row name="Topics">
          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => {
              const selected = settings.topics.includes(topic);

              return (
                <Chip
                  key={topic}
                  selected={selected}
                  onClick={() =>
                    update({
                      topics: selected
                        ? settings.topics.filter((name) => name !== topic)
                        : [...settings.topics, topic],
                    })
                  }
                >
                  {topic}
                </Chip>
              );
            })}
          </div>
        </Row>
      </PanelRows>

      <Dialog
        open={resetting}
        onClose={close}
        title="Reset background settings?"
        description="The example goes back to how it started."
        closeLabel="Close"
        footer={
          <>
            <Button onClick={close}>Cancel</Button>
            <Button variant="destructive" onClick={reset}>
              Reset
            </Button>
          </>
        }
      />
    </section>
  );
}
