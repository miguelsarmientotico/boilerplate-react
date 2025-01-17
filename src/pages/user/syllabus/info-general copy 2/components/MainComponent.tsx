import * as React from 'react';
import NavbarBreadcrumbs from '../../components/NavbarBreadcrumbs';
import DepartamentoCrud from './departamento-crud/DepartamentoCrud';
import UniversidadForm from './universidad-form/UniversidadForm';
import { Card } from '@mui/material';

export default function MainComponent() {
  const [navbar, setNavbar] = React.useState<string[]>([
    'Dashboard',
    'Información General',
  ]);
  return (
    <>
      <Card>
        <NavbarBreadcrumbs data={navbar} />
        <UniversidadForm />
        <DepartamentoCrud />
      </Card>
    </>
  );
}
