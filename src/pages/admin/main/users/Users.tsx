import * as React from 'react';
import type {} from '@mui/x-date-pickers/themeAugmentation';
import type {} from '@mui/x-charts/themeAugmentation';
import type {} from '@mui/x-data-grid/themeAugmentation';
import type {} from '@mui/x-tree-view/themeAugmentation';
import { alpha } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import AppNavbar from './components/AppNavbar';
import Header from './components/Header';
import MainGrid from './components/MainGrid';
import SideMenu from './components/SideMenu';
import DialogFormProvider from './context/DialogForm/DialogFormProvider';
import FormDialog from './components/FormDialog';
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

export default function Users(props: { disableCustomTheme?: boolean }) {
  return (
    <>
      <DialogFormProvider>
        <MainGrid />
        <FormDialog />
      </DialogFormProvider>
    </>
  );
}
