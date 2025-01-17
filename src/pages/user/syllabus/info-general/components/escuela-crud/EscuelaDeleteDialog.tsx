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
import { useEscuelaContext } from '../../context';

export default function EscuelaDeleteDialog() {
  const { state, closeDeleteEscuelaDialog } = useEscuelaContext();

  const onDelete = async () => {
    //llamado al servicio de eliminacion
    console.log('delete', state.contentEscuelaDialog.id);
    closeDeleteEscuelaDialog();
  };

  return (
    <Dialog
      open={state.isOpenEscuelaDeleteDialog}
      onClose={closeDeleteEscuelaDialog}
    >
      <DialogTitle>Eliminar Escuela</DialogTitle>
      <DialogContent>
        <Grid container spacing={3}>
          Esta seguro que desea eliminar "{`${state.contentEscuelaDialog.name}`}
          "
        </Grid>
        {/* Aquí puedes añadir el formulario */}
      </DialogContent>
      <DialogActions>
        <Button
          variant="outlined"
          color="error"
          onClick={closeDeleteEscuelaDialog}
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
