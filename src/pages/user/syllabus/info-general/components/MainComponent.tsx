import * as React from 'react';
import NavbarBreadcrumbs from '../../components/NavbarBreadcrumbs';
import DepartamentoCrud from './departamento-crud/DepartamentoCrud';
import UniversidadForm from './universidad-form/UniversidadForm';
import { Card } from '@mui/material';
import FacultadCrud from './facultad-crud/FacultadCrud';
import EscuelaCrud from './escuela-crud/EscuelaCrud';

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
        <FacultadCrud />
        <DepartamentoCrud />
        <EscuelaCrud />
      </Card>
    </>
  );
}
