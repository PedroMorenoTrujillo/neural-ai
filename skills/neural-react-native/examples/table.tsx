import { NeuTable } from '@neural-ui/react-native/table';

export function TableExample() {
  return (
    <NeuTable rows={[{ id: "a", age: 42 }]} columns={[{ key: "age", label: "Years", value: row => row.age }]} />
  );
}
