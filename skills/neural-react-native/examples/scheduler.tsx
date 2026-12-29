import { NeuScheduler } from '@neural-ui/react-native/scheduler';

export function SchedulerExample() {
  return (
    <NeuScheduler events={[{ id: "a", title: "Review", date: "2026-10-12", start: "09:00", end: "10:00" }]} />
  );
}
