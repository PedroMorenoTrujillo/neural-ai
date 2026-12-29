import type { ComponentProps } from 'react';
import { NeuPassword } from '@neural-ui/react-native/password';

export function PasswordExample({ onRevealedChange }: Pick<ComponentProps<typeof NeuPassword>, 'onRevealedChange'>) {
  return (
    <NeuPassword label="Secret" onRevealedChange={onRevealedChange} />
  );
}
