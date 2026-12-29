import type { ComponentProps } from 'react';
import { NeuAccordion } from '@neural-ui/react-native/accordion';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function AccordionExample({ onExpandedChange }: Pick<ComponentProps<typeof NeuAccordion>, 'onExpandedChange'>) {
  return (
    <NeuAccordion items={options} defaultExpanded={['a']} onExpandedChange={onExpandedChange} />
  );
}
