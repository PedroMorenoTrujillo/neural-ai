import { useState } from 'react';
import { Input } from '@neural-ui/react/input';
import { Select } from '@neural-ui/react/select';
import { Checkbox } from '@neural-ui/react/checkbox';
import { Button } from '@neural-ui/react/button';

export function ContactForm() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('mad');
  const [updates, setUpdates] = useState(false);
  const [saved, setSaved] = useState('');
  return <form onSubmit={event => {
    event.preventDefault();
    setSaved([name.trim(), city, updates ? 'yes' : 'no'].join(' · '));
  }}>
    <Input label="Name" required value={name} onChange={event => setName(event.currentTarget.value)} />
    <Select label="City" options={[{ value: 'mad', label: 'Madrid' }, { value: 'lis', label: 'Lisbon' }]}
      value={city} onValueChange={setCity} />
    <Checkbox label="Updates" checked={updates} onChange={event => setUpdates(event.currentTarget.checked)} />
    <Button type="submit" disabled={!name.trim()}>Save</Button>
    <output>{saved}</output>
  </form>;
}
