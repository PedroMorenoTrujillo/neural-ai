import { NeuTimeline } from '@neural-ui/react-native/timeline';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function TimelineExample() {
  return (
    <NeuTimeline items={options} />
  );
}
