import { Text } from 'react-native';
import { NeuPopover } from '@neural-ui/react-native/popover';

export function PopoverExample() {
  return (
    <NeuPopover label="Details"><Text>Delivery takes two days.</Text></NeuPopover>
  );
}
