import { Text } from 'react-native';
import { NeuBottomSheet } from '@neural-ui/react-native/bottom-sheet';

export function BottomSheetExample() {
  return (
    <NeuBottomSheet defaultOpen title="Details"><Text>Current order</Text></NeuBottomSheet>
  );
}
