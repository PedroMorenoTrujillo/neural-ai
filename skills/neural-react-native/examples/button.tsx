import { NeuButton } from '@neural-ui/react-native/button';

export function ButtonExample({ onSave }: { onSave: () => void }) {
  return (
    <NeuButton label="Save" onPressed={onSave} />
  );
}
