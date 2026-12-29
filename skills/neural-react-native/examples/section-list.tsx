import type { ComponentProps } from 'react';
import { NeuSectionList } from '@neural-ui/react-native/section-list';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function SectionListExample({ onSelected }: Pick<ComponentProps<typeof NeuSectionList>, 'onSelected'>) {
  return (
    <NeuSectionList sections={[{ key: 'one', title: 'One', data: options }]} onSelected={onSelected} />
  );
}
