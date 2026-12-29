import type { ComponentProps } from 'react';
import { NeuNotificationCenter } from '@neural-ui/react-native/notification-center';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function NotificationCenterExample({ onActivated }: Pick<ComponentProps<typeof NeuNotificationCenter>, 'onActivated'>) {
  return (
    <NeuNotificationCenter items={options} onActivated={onActivated} />
  );
}
