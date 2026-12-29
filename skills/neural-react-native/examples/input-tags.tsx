import type { ComponentProps } from 'react';
import { NeuInputTags } from '@neural-ui/react-native/input-tags';

export function InputTagsExample({ onValueChange }: Pick<ComponentProps<typeof NeuInputTags>, 'onValueChange'>) {
  return (
    <NeuInputTags label="Tags" onValueChange={onValueChange} />
  );
}
