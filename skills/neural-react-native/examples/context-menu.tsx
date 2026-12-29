import { Text } from 'react-native';
import { NeuContextMenu } from '@neural-ui/react-native/context-menu';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function ContextMenuExample() {
  return (
    <NeuContextMenu label="Options" items={options}><Text>Long press for actions</Text></NeuContextMenu>
  );
}
