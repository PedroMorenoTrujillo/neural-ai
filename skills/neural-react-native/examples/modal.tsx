import { Text } from 'react-native';
import { NeuModal } from '@neural-ui/react-native/modal';

export function ModalExample() {
  return (
    <NeuModal defaultOpen title="Details"><Text>Current order</Text></NeuModal>
  );
}
