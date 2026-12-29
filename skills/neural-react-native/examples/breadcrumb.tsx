import type { ComponentProps } from 'react';
import { NeuBreadcrumb } from '@neural-ui/react-native/breadcrumb';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function BreadcrumbExample({ onSelected }: Pick<ComponentProps<typeof NeuBreadcrumb>, 'onSelected'>) {
  return (
    <NeuBreadcrumb items={options} onSelected={onSelected} />
  );
}
