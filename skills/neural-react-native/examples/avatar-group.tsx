import { NeuAvatarGroup } from '@neural-ui/react-native/avatar-group';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function AvatarGroupExample() {
  return (
    <NeuAvatarGroup items={options} />
  );
}
