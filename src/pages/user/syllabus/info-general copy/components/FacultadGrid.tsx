import * as React from 'react';
import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CustomizedDataGrid from './CustomizedDataGrid';
import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useFormContext } from '../context/FormContext';

export default function FacultadGrid() {
  const { openDialogCreate } = useFormContext();

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        maxWidth: { sm: '100%' },
      }}
    >
      {/* cards */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          py: 2,
          px: 2,
          alignItems: 'center',
        }}
      >
        <Typography component="h2" variant="h6">
          Facultad
        </Typography>

        <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={() => {
            openDialogCreate();
          }}
        >
          Agregar Facultad
        </Button>
      </Box>
      <Grid container spacing={2} columns={12}>
        <Grid size={{ md: 12 }}>
          <CustomizedDataGrid />
        </Grid>
      </Grid>
    </Box>
  );
}
