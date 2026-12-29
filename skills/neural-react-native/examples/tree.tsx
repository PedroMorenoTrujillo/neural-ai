import type { ComponentProps } from 'react';
import { NeuTree } from '@neural-ui/react-native/tree';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function TreeExample({ onSelected }: Pick<ComponentProps<typeof NeuTree>, 'onSelected'>) {
  return (
    <NeuTree nodes={options} onSelected={onSelected} />
  );
}
