import * as React from 'react';
import type {} from '@mui/x-date-pickers/themeAugmentation';
import type {} from '@mui/x-charts/themeAugmentation';
import type {} from '@mui/x-data-grid/themeAugmentation';
import type {} from '@mui/x-tree-view/themeAugmentation';
import MainGrid from './temp/MainGrid';
import FacultadGrid from './components/FacultadGrid';
import DialogFormProvider from './context/DialogForm/DialogFormProvider';
import FormDialog from './components/FormDialog';
import EscuelaGrid from './components/EscuelaGrid';
import DepartamentoGrid from './components/DepartamentoGrid';
import CustomizeForm from './components/CustomizeForm';
import MainComponent from './components/MainComponent';
/*
import Crud from './components/Crud';
import { PrimeReactProvider, PrimeReactContext } from 'primereact/api';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import 'primeicons/primeicons.css';

export default function Users(props: { disableCustomTheme?: boolean }) {
  return (
    <>
      <PrimeReactProvider>
        <Crud />
      </PrimeReactProvider>
    </>
  );
}
  */

export default function InfoGeneral(props: { disableCustomTheme?: boolean }) {
  return (
    <>
      <MainComponent />
    </>
  );
}
