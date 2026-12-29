import { NeuMeterGroup } from '@neural-ui/react-native/meter-group';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function MeterGroupExample() {
  return (
    <NeuMeterGroup items={[{ ...options[0], value: 1 }]} />
  );
}
