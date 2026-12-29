import { NeuConfirmDialog } from '@neural-ui/react-native/confirm-dialog';

export function ConfirmDialogExample() {
  return (
    <NeuConfirmDialog defaultOpen title="Continue?" message="Your draft will be saved." />
  );
}
