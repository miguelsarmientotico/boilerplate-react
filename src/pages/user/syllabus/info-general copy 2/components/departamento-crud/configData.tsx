import * as React from 'react';
import { GridRowsProp, GridColDef } from '@mui/x-data-grid';
import { IconButton, Menu, MenuItem } from '@mui/material';
import MoreHorizRoundedIcon from '@mui/icons-material/MoreHorizRounded';
import { useDepartamentoContext } from '../../context';

export const columns: GridColDef[] = [
  {
    field: 'id',
    headerName: 'ID',
    flex: 1,
    minWidth: 80,
  },
  {
    field: 'name',
    headerName: 'Nombres',
    flex: 1,
    minWidth: 80,
  },
  {
    field: 'actions',
    type: 'actions',
    headerName: 'Acciones',
    cellClassName: 'actions',
    align: 'center',
    getActions: (data: any) => {
      const { openUpdateDepartamentoDialog, openDeleteDepartamentoDialog } =
        useDepartamentoContext();
      const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
      const open = Boolean(anchorEl);
      const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
      };
      const handleEdit = () => {
        openUpdateDepartamentoDialog(data.row);
        console.log(data.row);
      };
      const handleDelete = () => {
        openDeleteDepartamentoDialog(data.row);
        console.log('eliminar', data.row);
      };
      const handleClose = () => {
        setAnchorEl(null);
      };

      return [
        <>
          <IconButton
            onClick={handleClick}
            size="small"
            aria-controls={open ? 'account-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            sx={{
              borderRadius: '100px',
            }}
          >
            <MoreHorizRoundedIcon />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            id="account-menu"
            aria-labelledby="account-menu"
            open={open}
            onClose={handleClose}
            onClick={handleClose}
            transformOrigin={{ horizontal: 'left', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'left', vertical: 'top' }}
          >
            <MenuItem onClick={handleEdit}>Editar</MenuItem>
            <MenuItem onClick={handleDelete}>Eliminar</MenuItem>
          </Menu>
        </>,
      ];
    },
  },

  //{
  //field: 'conversions',
  //headerName: 'Daily Conversions',
  //flex: 1,
  //minWidth: 150,
  //renderCell: renderSparklineCell,
  //},
];

export const rows: GridRowsProp = [
  {
    id: 1,
    name: 'Departamento de Sistemas',
  },
];
