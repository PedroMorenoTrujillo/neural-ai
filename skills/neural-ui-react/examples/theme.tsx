import '@neural-ui/react/styles.css';
import { NeuralProvider } from '@neural-ui/react';
import type { ReactNode } from 'react';

export function AppTheme({ children, initialTime }: { children: ReactNode; initialTime: number }) {
  return <NeuralProvider locale="es-ES" timeZone="Europe/Madrid" now={initialTime}>
    {children}
  </NeuralProvider>;
}
