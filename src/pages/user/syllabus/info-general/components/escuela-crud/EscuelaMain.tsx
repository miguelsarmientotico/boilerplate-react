import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EscuelaTable from './EscuelaTable';
import { useEscuelaContext } from '../../context';

export default function EscuelaMain() {
  const { openCreateEscuelaDialog } = useEscuelaContext();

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
          Escuela
        </Typography>

        <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={() => {
            openCreateEscuelaDialog();
          }}
        >
          Agregar Escuela
        </Button>
      </Box>
      <Grid container spacing={2} columns={12}>
        <Grid size={{ md: 12 }}>
          <EscuelaTable />
        </Grid>
      </Grid>
    </Box>
  );
}
