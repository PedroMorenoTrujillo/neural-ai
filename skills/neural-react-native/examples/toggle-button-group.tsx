import type { ComponentProps } from 'react';
import { NeuToggleButtonGroup } from '@neural-ui/react-native/toggle-button-group';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function ToggleButtonGroupExample({ onValueChange }: Pick<ComponentProps<typeof NeuToggleButtonGroup>, 'onValueChange'>) {
  return (
    <NeuToggleButtonGroup label="Tabs" options={options} onValueChange={onValueChange} />
  );
}
