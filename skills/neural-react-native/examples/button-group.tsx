import type { ComponentProps } from 'react';
import { NeuButtonGroup } from '@neural-ui/react-native/button-group';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function ButtonGroupExample({ onActivated }: Pick<ComponentProps<typeof NeuButtonGroup>, 'onActivated'>) {
  return (
    <NeuButtonGroup items={options} onActivated={onActivated} />
  );
}
