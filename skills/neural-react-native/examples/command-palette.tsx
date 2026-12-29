import type { ComponentProps } from 'react';
import { NeuCommandPalette } from '@neural-ui/react-native/command-palette';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function CommandPaletteExample({ onCommandAction }: Pick<ComponentProps<typeof NeuCommandPalette>, 'onCommandAction'>) {
  return (
    <NeuCommandPalette commands={options} onCommandAction={onCommandAction} />
  );
}
