import type { ComponentProps } from 'react';
import { NeuRadioGroup } from '@neural-ui/react-native/radio';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function RadioGroupExample({ onValueChange }: Pick<ComponentProps<typeof NeuRadioGroup>, 'onValueChange'>) {
  return (
    <NeuRadioGroup label="Choice" options={options} onValueChange={onValueChange} />
  );
}
