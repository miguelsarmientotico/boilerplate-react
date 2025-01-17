import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import FacultadTable from './FacultadTable';
import { useFacultadContext } from '../../context';

export default function FacultadMain() {
  const { openCreateFacultadDialog } = useFacultadContext();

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
            openCreateFacultadDialog();
          }}
        >
          Agregar Facultad
        </Button>
      </Box>
      <Grid container spacing={2} columns={12}>
        <Grid size={{ md: 12 }}>
          <FacultadTable />
        </Grid>
      </Grid>
    </Box>
  );
}
