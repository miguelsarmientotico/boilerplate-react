import * as React from 'react';
import { FormProvider } from '../context/FormContext';
import CustomizeForm from './CustomizeForm';
import FacultadGrid from './FacultadGrid';
import FormDialog from './FormDialog';
import NavbarBreadcrumbs from '../../components/NavbarBreadcrumbs';

export default function MainComponent() {
  const [navbar, setNavbar] = React.useState<string[]>([
    'Dashboard',
    'Información General',
  ]);
  return (
    <>
      <NavbarBreadcrumbs data={navbar} />
      <CustomizeForm />
      <FormProvider>
        <FormDialog />
        <FacultadGrid />
      </FormProvider>
    </>
  );
}
