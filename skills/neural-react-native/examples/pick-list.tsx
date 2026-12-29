import { NeuPickList } from '@neural-ui/react-native/pick-list';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function PickListExample() {
  return (
    <NeuPickList label="Items" options={options} />
  );
}
