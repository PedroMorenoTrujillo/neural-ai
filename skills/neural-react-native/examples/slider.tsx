import type { ComponentProps } from 'react';
import { NeuSlider } from '@neural-ui/react-native/slider';

export function SliderExample({ onValueChange }: Pick<ComponentProps<typeof NeuSlider>, 'onValueChange'>) {
  return (
    <NeuSlider label="Level" onValueChange={onValueChange} />
  );
}
