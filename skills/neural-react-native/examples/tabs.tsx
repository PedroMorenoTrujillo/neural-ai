import { Text } from 'react-native';
import { NeuTabs, NeuTabPanel } from '@neural-ui/react-native';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function TabsExample() {
  return (
    <NeuTabs tabs={options}><NeuTabPanel id="a"><Text>Madrid</Text></NeuTabPanel><NeuTabPanel id="b"><Text>Paris</Text></NeuTabPanel></NeuTabs>
  );
}
