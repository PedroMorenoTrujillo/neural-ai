import { NeuNumberInput } from '@neural-ui/react-native/number-input';

export function NumberInputExample() {
  return (
    <NeuNumberInput label="Quantity" min={1} max={10} defaultValue={2} />
  );
}
