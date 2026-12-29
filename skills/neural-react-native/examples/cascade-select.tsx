import { NeuCascadeSelect } from '@neural-ui/react-native/cascade-select';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function CascadeSelectExample() {
  return (
    <NeuCascadeSelect label="Location" nodes={options} />
  );
}
