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
import Dashboard from './dashboard/Dashboard';
import Users from './users/Users';

//export default function Syllabus(props: { disableCustomTheme?: boolean }) {
export default function Syllabus() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'row',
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
            <Routes>
              <Route path={`dashboard/*`} element={<Dashboard />} />
              <Route path={`users/*`} element={<Users />} />
            </Routes>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
