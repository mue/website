'use client';

import { PackTile, type PackImageProps } from '@mue/ui/pack-card';

import { FadeImage } from '@/app/components/ui/FadeImage';

type PackSwatchProps = {
  name: string;
  iconUrl?: string;
  colour?: string;
  className?: string;
};

export function PackImage({ alt = '', ...props }: PackImageProps) {
  return <FadeImage alt={alt} width={80} height={80} unoptimized {...props} />;
}

export function PackSwatch({ iconUrl, ...props }: PackSwatchProps) {
  return <PackTile src={iconUrl} image={PackImage} {...props} />;
}
