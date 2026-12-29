import { NeuDetailList } from '@neural-ui/react-native/detail-list';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function DetailListExample() {
  return (
    <NeuDetailList items={[{ ...options[0], value: 'Ada' }]} />
  );
}
