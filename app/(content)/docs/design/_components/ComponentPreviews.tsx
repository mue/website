'use client';

import { useState, type ReactNode } from 'react';

import { Button, IconButton } from '@mue/ui/button';
import { Chip } from '@mue/ui/chip';
import { Dialog } from '@mue/ui/dialog';
import { Field } from '@mue/ui/field';
import { Input } from '@mue/ui/input';
import { Menu } from '@mue/ui/menu';
import { PackTile } from '@mue/ui/pack-card';
import { PanelRows } from '@mue/ui/panel';
import { Segmented } from '@mue/ui/segmented';
import { Select } from '@mue/ui/select';
import { Skeleton } from '@mue/ui/skeleton';
import { Tabs } from '@mue/ui/tabs';
import { Tooltip, TooltipProvider } from '@mue/ui/tooltip';
import { CopyIcon, EllipsisIcon, HeartIcon, SearchIcon, Trash2Icon } from 'lucide-react';

const clocks = [
  { value: 'digital', label: 'Digital' },
  { value: 'analogue', label: 'Analogue' },
];

const languages = [
  { value: 'en-GB', label: 'English (UK)' },
  { value: 'fr', label: 'Français' },
  { value: 'de', label: 'Deutsch' },
];

function SelectPreview() {
  const [value, setValue] = useState('en-GB');
  return (
    <Select
      label="Language"
      value={value}
      options={languages}
      onChange={setValue}
      className="w-44"
    />
  );
}

function SegmentedPreview() {
  const [value, setValue] = useState('digital');
  return <Segmented label="Clock style" value={value} options={clocks} onChange={setValue} />;
}

function TabsPreview() {
  const [value, setValue] = useState('all');
  return (
    <Tabs
      label="Packs"
      value={value}
      onChange={setValue}
      tabs={[
        { value: 'all', label: 'All', count: 3 },
        { value: 'photos', label: 'Photos' },
      ]}
    />
  );
}

function ChipPreview() {
  const [selected, setSelected] = useState(['Nature']);
  return (
    <div className="flex gap-2">
      {['Nature', 'Cities'].map((name) => (
        <Chip
          key={name}
          selected={selected.includes(name)}
          onClick={() =>
            setSelected(
              selected.includes(name)
                ? selected.filter((other) => other !== name)
                : [...selected, name],
            )
          }
        >
          {name}
        </Chip>
      ))}
    </div>
  );
}

function DialogPreview() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Remove pack</Button>
      <Dialog
        open={open}
        onClose={close}
        title="Remove this pack?"
        description="You can add it again from the marketplace."
        closeLabel="Close"
        footer={
          <>
            <Button onClick={close}>Cancel</Button>
            <Button variant="destructive" onClick={close}>
              Remove
            </Button>
          </>
        }
      />
    </>
  );
}

/** A small working example of each component, by the slug of its page. */
const previews: Partial<Record<string, ReactNode>> = {
  button: (
    <div className="flex gap-2">
      <Button variant="primary">Save</Button>
      <Button>Cancel</Button>
    </div>
  ),
  field: (
    <div className="w-full max-w-52">
      <Field label="Name" hint="Used in the greeting.">
        <Input />
      </Field>
    </div>
  ),
  input: (
    <div className="relative w-full max-w-52">
      <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input type="search" aria-label="Search packs" placeholder="Mountains" className="ps-9" />
    </div>
  ),
  select: <SelectPreview />,
  segmented: <SegmentedPreview />,
  tabs: <TabsPreview />,
  chip: <ChipPreview />,
  panel: (
    <PanelRows className="w-full max-w-52">
      <div>Clock</div>
      <div>Weather</div>
    </PanelRows>
  ),
  'pack-card': (
    <div className="flex gap-2">
      <PackTile name="Seven wonders" colour="#6c7a92" />
      <PackTile name="Istanbul" colour="#c8553d" />
      <PackTile name="Quotes" />
    </div>
  ),
  dialog: <DialogPreview />,
  menu: (
    <Menu
      align="center"
      trigger={
        <IconButton label="More">
          <EllipsisIcon />
        </IconButton>
      }
      items={[
        { label: 'Duplicate', icon: <CopyIcon />, onSelect: () => {} },
        { label: 'Remove', icon: <Trash2Icon />, onSelect: () => {}, destructive: true },
      ]}
    />
  ),
  tooltip: (
    <TooltipProvider delayDuration={300}>
      <Tooltip label="Add to favourites">
        <IconButton label="Add to favourites">
          <HeartIcon />
        </IconButton>
      </Tooltip>
    </TooltipProvider>
  ),
  skeleton: (
    <div className="flex w-full max-w-52 items-center gap-3">
      <Skeleton className="size-10 shrink-0 rounded-full" />
      <div className="grid flex-1 gap-2">
        <Skeleton className="h-4" />
        <Skeleton className="h-3 w-2/3" />
      </div>
    </div>
  ),
};

export function ComponentPreview({ name }: { name: string }) {
  return previews[name] ?? null;
}
