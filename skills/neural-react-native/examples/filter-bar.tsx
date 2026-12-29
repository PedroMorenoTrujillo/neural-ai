import { NeuFilterBar } from '@neural-ui/react-native/filter-bar';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function FilterBarExample() {
  return (
    <NeuFilterBar options={options} />
  );
}
