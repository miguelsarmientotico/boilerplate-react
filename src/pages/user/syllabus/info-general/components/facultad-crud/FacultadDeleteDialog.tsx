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
import { useFacultadContext } from '../../context';

export default function FacultadDeleteDialog() {
  const { state, closeDeleteFacultadDialog } = useFacultadContext();

  const onDelete = async () => {
    //llamado al servicio de eliminacion
    console.log('delete', state.contentFacultadDialog.id);
    closeDeleteFacultadDialog();
  };

  return (
    <Dialog
      open={state.isOpenFacultadDeleteDialog}
      onClose={closeDeleteFacultadDialog}
    >
      <DialogTitle>Eliminar Facultad</DialogTitle>
      <DialogContent>
        <Grid container spacing={3}>
          Esta seguro que desea eliminar "
          {`${state.contentFacultadDialog.name}`}"
        </Grid>
        {/* Aquí puedes añadir el formulario */}
      </DialogContent>
      <DialogActions>
        <Button
          variant="outlined"
          color="error"
          onClick={closeDeleteFacultadDialog}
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
