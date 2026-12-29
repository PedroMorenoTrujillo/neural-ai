import { TextInput } from 'react-native';
import { NeuFormField } from '@neural-ui/react-native/form-field';

export function Email() {
  return (
    <NeuFormField label="Email">
      {id => <TextInput accessibilityLabel="Email" accessibilityLabelledBy={id} keyboardType="email-address" />}
    </NeuFormField>
  );
}
