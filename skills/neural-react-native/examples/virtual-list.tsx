import type { ComponentProps } from 'react';
import { NeuVirtualList } from '@neural-ui/react-native/virtual-list';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function VirtualListExample({ onSelected }: Pick<ComponentProps<typeof NeuVirtualList>, 'onSelected'>) {
  return (
    <NeuVirtualList items={options} onSelected={onSelected} />
  );
}
