import { NeuMenu } from '@neural-ui/react-native/menu';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function MenuExample() {
  return (
    <NeuMenu label="Options" items={options} />
  );
}
