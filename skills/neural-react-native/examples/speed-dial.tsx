import { NeuSpeedDial } from '@neural-ui/react-native/speed-dial';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function SpeedDialExample() {
  return (
    <NeuSpeedDial actions={options} />
  );
}
