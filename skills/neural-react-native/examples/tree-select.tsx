import { NeuTreeSelect } from '@neural-ui/react-native/tree-select';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function TreeSelectExample() {
  return (
    <NeuTreeSelect label="Location" nodes={options} />
  );
}
