import { useState } from 'react';
import { View } from 'react-native';
import { NeuInput, NeuNumberInput, NeuSwitch, NeuButton } from '@neural-ui/react-native';

export function OrderForm({ save }: { save: (name: string, count: number) => void }) {
  const [name, setName] = useState('');
  const [count, setCount] = useState(1);
  const [locked, setLocked] = useState(false);
  return (
    <View>
      <NeuInput label="Name" value={name} onValueChange={setName} readonly={locked} />
      <NeuNumberInput label="Quantity" min={1} max={10}
        value={count} onValueChange={setCount} readonly={locked} />
      <NeuSwitch label="Lock details" checked={locked} onCheckedChange={setLocked} />
      <NeuButton label="Save" disabled={!name.trim()} onPressed={() => save(name.trim(), count)} />
    </View>
  );
}
