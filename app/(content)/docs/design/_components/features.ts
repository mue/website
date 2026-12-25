import type { ComponentType } from 'react';

import { ButtonDemo } from './demos/ButtonDemo';
import { ChipDemo } from './demos/ChipDemo';
import { DialogDemo } from './demos/DialogDemo';
import { FieldDemo } from './demos/FieldDemo';
import { InputDemo } from './demos/InputDemo';
import { MenuDemo } from './demos/MenuDemo';
import { MotionDemo } from './demos/MotionDemo';
import { PackCardDemo } from './demos/PackCardDemo';
import { PanelDemo } from './demos/PanelDemo';
import { SegmentedDemo } from './demos/SegmentedDemo';
import { SelectDemo } from './demos/SelectDemo';
import { SkeletonDemo } from './demos/SkeletonDemo';
import { TabsDemo } from './demos/TabsDemo';
import { TooltipDemo } from './demos/TooltipDemo';
import { ColourSpecimen } from './ColourSpecimen';
import { MotionSpecimen } from './MotionSpecimen';
import { SettingsExample } from './SettingsExample';
import { SizeSpecimen } from './SizeSpecimen';
import { TypeSpecimen } from './TypeSpecimen';

/** What a page shows above its text, by slug. Pages that are missing here only have text. */
export const features: Partial<Record<string, ComponentType>> = {
  'foundations/colour': ColourSpecimen,
  'foundations/type': TypeSpecimen,
  'foundations/size-and-shape': SizeSpecimen,
  'foundations/motion': MotionSpecimen,
  'components/button': ButtonDemo,
  'components/field': FieldDemo,
  'components/input': InputDemo,
  'components/select': SelectDemo,
  'components/segmented': SegmentedDemo,
  'components/tabs': TabsDemo,
  'components/chip': ChipDemo,
  'components/panel': PanelDemo,
  'components/pack-card': PackCardDemo,
  'components/dialog': DialogDemo,
  'components/menu': MenuDemo,
  'components/motion': MotionDemo,
  'components/tooltip': TooltipDemo,
  'components/skeleton': SkeletonDemo,
  'patterns/settings': SettingsExample,
};
