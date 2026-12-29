import type { ComponentProps } from 'react';
import { NeuCheckbox } from '@neural-ui/react-native/checkbox';

export function CheckboxExample({ onCheckedChange }: Pick<ComponentProps<typeof NeuCheckbox>, 'onCheckedChange'>) {
  return (
    <NeuCheckbox label="Check" onCheckedChange={onCheckedChange} />
  );
}
