import { NeuAutocomplete } from '@neural-ui/react-native/autocomplete';

const options = [{ id: 'a', label: 'Madrid' }, { id: 'b', label: 'Paris' }] as const;

export function AutocompleteExample() {
  return (
    <NeuAutocomplete options={options} label="Choice" />
  );
}
