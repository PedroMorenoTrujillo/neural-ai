import { NeuNav } from '@neural-ui/react-native/nav';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function NavExample() {
  return (
    <NeuNav items={options} />
  );
}
