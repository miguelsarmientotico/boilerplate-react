import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  OutlinedInput,
  TextField,
} from '@mui/material';
import Grid from '@mui/material/Grid2';
import { useDepartamentoContext } from '../../context';

export default function DepartamentoDeleteDialog() {
  const { state, closeDeleteDepartamentoDialog } = useDepartamentoContext();

  const onDelete = async () => {
    //llamado al servicio de eliminacion
    console.log('delete', state.contentDepartamentoDialog.id);
    closeDeleteDepartamentoDialog();
  };

  return (
    <Dialog
      open={state.isOpenDepartamentoDeleteDialog}
      onClose={closeDeleteDepartamentoDialog}
    >
      <DialogTitle>Eliminar Facultad</DialogTitle>
      <DialogContent>
        <Grid container spacing={3}>
          Esta seguro que desea eliminar "
          {`${state.contentDepartamentoDialog.name}`}"
        </Grid>
        {/* Aquí puedes añadir el formulario */}
      </DialogContent>
      <DialogActions>
        <Button
          variant="outlined"
          color="error"
          onClick={closeDeleteDepartamentoDialog}
        >
          Cerrar
        </Button>
        <Button variant="outlined" onClick={onDelete}>
          Eliminar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
