import type { ComponentProps } from 'react';
import { NeuInlineEditor } from '@neural-ui/react-native/inline-editor';

export function InlineEditorExample({ onSaved }: Pick<ComponentProps<typeof NeuInlineEditor>, 'onSaved'>) {
  return (
    <NeuInlineEditor label="Name" onSaved={onSaved} />
  );
}
