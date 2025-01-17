import * as React from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import AnalyticsRoundedIcon from '@mui/icons-material/AnalyticsRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import InfoRoundedIcon from '@mui/icons-material/InfoRounded';
import HelpRoundedIcon from '@mui/icons-material/HelpRounded';

const mainListItems = [
  { text: 'Home', icon: <HomeRoundedIcon />, path: 'login' },
  {
    text: 'Template',
    icon: <HomeRoundedIcon />,
    path: 'template',
  },
  {
    text: 'Informacion General',
    icon: <HomeRoundedIcon />,
    path: 'info-general',
  },
  { text: 'Autoridades', icon: <HomeRoundedIcon />, path: 'autoridades' },
  { text: 'Escuela', icon: <HomeRoundedIcon />, path: 'escuela' },
  { text: 'Base Legal', icon: <HomeRoundedIcon />, path: 'base-legal' },
  { text: 'Diagnostico', icon: <HomeRoundedIcon />, path: 'diagnostico' },
  {
    text: 'Fundamentos Axiologicos',
    icon: <HomeRoundedIcon />,
    path: 'fundamento',
  },
  {
    text: 'Grado y Titulos',
    icon: <HomeRoundedIcon />,
    path: 'gradosytitulos',
  },
  {
    text: 'Modalidad de Ensenanza',
    icon: <HomeRoundedIcon />,
    path: 'modalidad',
  },
  { text: 'Perfiles', icon: <HomeRoundedIcon />, path: 'perfiles' },
  { text: 'Competencias', icon: <HomeRoundedIcon />, path: 'competencias' },
  { text: 'Asignaturas', icon: <HomeRoundedIcon />, path: 'asignaturas' },
  {
    text: 'Lineamientos Metodologicos',
    icon: <HomeRoundedIcon />,
    path: 'lineamiento',
  },
  { text: 'Equivalencias', icon: <HomeRoundedIcon />, path: 'equivalencias' },
  { text: 'Modulos', icon: <HomeRoundedIcon />, path: 'modulos' },
  { text: 'Docentes', icon: <HomeRoundedIcon />, path: 'docentes' },
];

const secondaryListItems = [
  { text: 'Settings', icon: <SettingsRoundedIcon /> },
  { text: 'About', icon: <InfoRoundedIcon /> },
  { text: 'Feedback', icon: <HelpRoundedIcon /> },
];

export default function MenuContent() {
  const navigate = useNavigate();
  return (
    <Stack sx={{ flexGrow: 1, p: 2, justifyContent: 'space-between' }}>
      <List dense>
        {mainListItems.map((item, index) => (
          <ListItem
            key={index}
            disablePadding
            sx={{
              display: 'block',
            }}
          >
            <ListItemButton
              selected={index === 0}
              onClick={() => navigate(item.path)}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <List dense>
        {secondaryListItems.map((item, index) => (
          <ListItem key={index} disablePadding sx={{ display: 'block' }}>
            <ListItemButton>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Stack>
  );
}
