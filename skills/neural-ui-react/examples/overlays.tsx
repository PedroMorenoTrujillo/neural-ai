import { useState } from 'react';
import { Button } from '@neural-ui/react/button';
import { Dialog } from '@neural-ui/react/dialog';

export function ShippingHelp() {
  const [open, setOpen] = useState(false);
  return <>
    <Button type="button" onClick={() => setOpen(true)}>Shipping details</Button>
    <Dialog title="Delivery" open={open} onOpenChange={setOpen} restoreFocus>
      <p>Orders arrive within two working days.</p>
      <Button type="button" onClick={() => setOpen(false)}>Done</Button>
    </Dialog>
  </>;
}
