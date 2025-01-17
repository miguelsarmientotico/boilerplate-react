import * as React from 'react';
import { FacultadProvider } from '../../context';
import FacultadDialog from './FacultadDialog';
import FacultadMain from './FacultadMain';
import FacultadDeleteDialog from './FacultadDeleteDialog';

export default function FacultadCrud() {
  return (
    <FacultadProvider>
      <FacultadDialog />
      <FacultadDeleteDialog />
      <FacultadMain />
    </FacultadProvider>
  );
}
