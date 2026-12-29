import type { ComponentProps } from 'react';
import { NeuChip } from '@neural-ui/react-native/chip';

export function ChipExample({ onSelectedChange }: Pick<ComponentProps<typeof NeuChip>, 'onSelectedChange'>) {
  return (
    <NeuChip label="Test" onSelectedChange={onSelectedChange} />
  );
}
