import { NeuToolbar } from '@neural-ui/react-native/toolbar';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function ToolbarExample() {
  return (
    <NeuToolbar actions={options} />
  );
}
