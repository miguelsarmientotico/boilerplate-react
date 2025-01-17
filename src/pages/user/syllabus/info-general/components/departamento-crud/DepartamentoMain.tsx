import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DepartamentoTable from './DepartamentoTable';
import { useDepartamentoContext } from '../../context';

export default function DepartamentoMain() {
  const { openCreateDepartamentoDialog } = useDepartamentoContext();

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
          Departamento
        </Typography>

        <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={() => {
            openCreateDepartamentoDialog();
          }}
        >
          Agregar Departamento
        </Button>
      </Box>
      <Grid container spacing={2} columns={12}>
        <Grid size={{ md: 12 }}>
          <DepartamentoTable />
        </Grid>
      </Grid>
    </Box>
  );
}
