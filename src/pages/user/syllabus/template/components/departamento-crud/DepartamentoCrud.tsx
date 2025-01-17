import * as React from 'react';
import { DepartamentoProvider } from '../../context';
import DepartamentoDialog from './DepartamentoDialog';
import DepartamentoMain from './DepartamentoMain';
import DepartamentoDeleteDialog from './DepartamentoDeleteDialog';

export default function DepartamentoCrud() {
  return (
    <DepartamentoProvider>
      <DepartamentoDialog />
      <DepartamentoDeleteDialog />
      <DepartamentoMain />
    </DepartamentoProvider>
  );
}
