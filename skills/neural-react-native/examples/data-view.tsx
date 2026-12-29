import { Text } from 'react-native';
import { NeuDataView } from '@neural-ui/react-native/data-view';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function DataViewExample() {
  return (
    <NeuDataView items={options}>{({ item }) => <Text>{item.label}</Text>}</NeuDataView>
  );
}
