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
import SideMenu from './components/SideMenu';
import { Route, Routes } from 'react-router-dom';
import InfoGeneral from './info-general/InfoGeneral';
import Template from './template/InfoGeneral';
import Container from '@mui/material/Container';

export default function Syllabus(props: { disableCustomTheme?: boolean }) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'row',
        backgroundColor: 'red',
      }}
    >
      <SideMenu />
      <AppNavbar />
      {/* Main content */}
      <Box
        component="main"
        sx={(theme) => ({
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: theme.vars
            ? `rgba(${theme.vars.palette.background.defaultChannel} / 1)`
            : alpha(theme.palette.background.default, 1),
          height: '100vh', // Or a fixed height
        })}
      >
        <Header />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            overflowY: 'auto',
            pt: 3,
            pb: 10,
            backgroundColor: '#fff9fa',
          }}
        >
          <Stack
            spacing={2}
            sx={{
              alignItems: 'center',
              mx: 3,
              mt: { xs: 8, md: 0 },
            }}
          >
            <Container
              sx={{
                maxWidth: {
                  xl: 1536, // Ancho máximo para pantallas extra grandes
                  lg: 1280, // Ancho máximo para pantallas grandes
                  md: 960, // Ancho máximo para pantallas medianas
                  sm: 600, // Ancho máximo para pantallas pequeñas
                  xs: '100%', // Ancho máximo p
                },
              }}
            >
              <Routes>
                <Route path={`template/*`} element={<Template />} />
                <Route path={`dashboard/*`} element={<InfoGeneral />} />
                <Route path={`login/*`} element={<InfoGeneral />} />
                <Route path={`info-general/*`} element={<InfoGeneral />} />
                <Route path={`autoridades/*`} element={<InfoGeneral />} />
                <Route path={`escuela/*`} element={<InfoGeneral />} />
                <Route path={`base-legal/*`} element={<InfoGeneral />} />
                <Route path={`diagnostico/*`} element={<InfoGeneral />} />
                <Route path={`fundamento/*`} element={<InfoGeneral />} />
                <Route path={`gradosytitulos/*`} element={<InfoGeneral />} />
                <Route path={`modalidad/*`} element={<InfoGeneral />} />
                <Route path={`perfiles/*`} element={<InfoGeneral />} />
                <Route path={`competencias/*`} element={<InfoGeneral />} />
                <Route path={`asignaturas/*`} element={<InfoGeneral />} />
                <Route path={`lineamiento/*`} element={<InfoGeneral />} />
                <Route path={`equivalencias/*`} element={<InfoGeneral />} />
                <Route path={`modulos/*`} element={<InfoGeneral />} />
                <Route path={`docentes/*`} element={<InfoGeneral />} />
                <Route path={`test/*`} element={<InfoGeneral />} />
              </Routes>
            </Container>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
