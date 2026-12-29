import type { ComponentProps } from 'react';
import { NeuStepper } from '@neural-ui/react-native/stepper';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function StepperExample({ onActiveStepChange }: Pick<ComponentProps<typeof NeuStepper>, 'onActiveStepChange'>) {
  return (
    <NeuStepper steps={options} onActiveStepChange={onActiveStepChange} />
  );
}
