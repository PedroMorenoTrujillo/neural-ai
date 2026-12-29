import { NeuSidebar } from '@neural-ui/react-native/sidebar';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function SidebarExample() {
  return (
    <NeuSidebar defaultOpen title="Sections" items={options} />
  );
}
