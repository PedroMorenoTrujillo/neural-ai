import { Table, type TableColumn } from '@neural-ui/react/table';

type Project = { id: string; name: string };
const columns: TableColumn<Project>[] = [
  { id: 'name', header: 'Name', cell: row => row.name, compare: (a, b) => a.name.localeCompare(b.name) },
];

export function Projects() {
  return <Table caption="Projects" columns={columns} getRowId={row => row.id}
    rows={[{ id: 'p2', name: 'Birch' }, { id: 'p1', name: 'Atlas' }]} />;
}
