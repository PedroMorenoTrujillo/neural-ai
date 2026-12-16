import { createRoot } from 'react-dom/client';
import { ContactForm } from '../../skills/neural-ui-react/examples/forms';
import { ShippingHelp } from '../../skills/neural-ui-react/examples/overlays';
import { Projects } from '../../skills/neural-ui-react/examples/table';
import { AppTheme } from '../../skills/neural-ui-react/examples/theme';

createRoot(document.getElementById('root')!).render(
  <AppTheme initialTime={Date.UTC(2026, 11, 16)}>
    <ContactForm /><ShippingHelp /><Projects />
  </AppTheme>
);
