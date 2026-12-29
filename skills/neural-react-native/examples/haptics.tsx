import { NeuHapticsProvider, NeuButton, type NeuHapticsDriver } from '@neural-ui/react-native';

export function Save({ driver, save }: { driver: NeuHapticsDriver | null; save: () => void }) {
  return (
    <NeuHapticsProvider driver={driver} enabled={driver !== null} minimumIntervalMs={80}>
      <NeuButton label="Save" haptic="press" onPressed={save} />
    </NeuHapticsProvider>
  );
}
