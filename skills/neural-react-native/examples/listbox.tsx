import { NeuListbox } from '@neural-ui/react-native/listbox';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function ListboxExample() {
  return (
    <NeuListbox label="Cities" options={options} />
  );
}
