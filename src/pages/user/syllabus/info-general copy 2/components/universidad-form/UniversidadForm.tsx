import * as React from 'react';
import { UniversidadProvider } from './context';
import UniversidadMain from './UniversidadMain';

export default function UniversidadForm() {
  return (
    <UniversidadProvider>
      <UniversidadMain />
    </UniversidadProvider>
  );
}
