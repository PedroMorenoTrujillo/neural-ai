import { NeuSelect } from '@neural-ui/react-native/select';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function SelectExample() {
  return (
    <NeuSelect label="City" options={options} />
  );
}
