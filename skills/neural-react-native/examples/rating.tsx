import type { ComponentProps } from 'react';
import { NeuRating } from '@neural-ui/react-native/rating';

export function RatingExample({ onValueChange }: Pick<ComponentProps<typeof NeuRating>, 'onValueChange'>) {
  return (
    <NeuRating label="Rate" onValueChange={onValueChange} />
  );
}
