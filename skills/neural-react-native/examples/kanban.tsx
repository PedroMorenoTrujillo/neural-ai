import { NeuKanban } from '@neural-ui/react-native/kanban';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function KanbanExample() {
  return (
    <NeuKanban columns={options} defaultCards={[{ id: "1", column: "a", title: "Check layout" }]} />
  );
}
