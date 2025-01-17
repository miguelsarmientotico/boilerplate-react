import * as React from 'react';
import { EscuelaProvider } from '../../context';
import EscuelaDialog from './EscuelaDialog';
import EscuelaMain from './EscuelaMain';
import EscuelaDeleteDialog from './EscuelaDeleteDialog';

export default function EscuelaCrud() {
  return (
    <EscuelaProvider>
      <EscuelaDialog />
      <EscuelaDeleteDialog />
      <EscuelaMain />
    </EscuelaProvider>
  );
}
