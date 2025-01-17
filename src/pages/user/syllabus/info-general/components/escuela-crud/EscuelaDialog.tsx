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
import { useEffect } from 'react';
import { useEscuelaContext } from '../../context';

import { styled } from '@mui/system';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { z } from '@/utils/zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Escuela, EscuelaDefault } from '../../model';

const FormGrid = styled(Grid)(() => ({
  display: 'flex',
  flexDirection: 'column',
}));

const schema = z
  .object({
    name: z.string().min(1, { message: 'El campo no puede estar vacio' }),
  })
  .required();

export default function EscuelaDialog() {
  const { state, closeEscuelaDialog } = useEscuelaContext();
  const {
    control,
    handleSubmit,
    reset,
    register,
    setValue,
    formState: { errors },
  } = useForm<Escuela>({
    resolver: zodResolver(schema),
    defaultValues: EscuelaDefault,
  });

  useEffect(() => {
    setValue('id', state.contentEscuelaDialog.id);
    setValue('name', state.contentEscuelaDialog.name);
  }, [state.operationEscuelaDialog]);

  const onSubmit: SubmitHandler<Escuela> = async (data) => {
    if (state.operationEscuelaDialog === 'CREATE') {
      console.log('createDialog correct', data);
      //llamado al servicio de creacion
    } else if (state.operationEscuelaDialog === 'UPDATE') {
      console.log('update', data);
      //llamado al servicio de actualizacion
    }
    closeEscuelaDialog();
  };

  return (
    <Dialog open={state.isOpenEscuelaDialog} onClose={closeEscuelaDialog}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>
          {state.operationEscuelaDialog === 'CREATE' ? 'Crear' : 'Actualizar'}{' '}
          Escuela
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3}>
            <FormGrid
              size={{
                xs: 12,
                md: 12,
              }}
            >
              <FormLabel htmlFor="name" required>
                Nombre
              </FormLabel>
              <Controller
                name="name"
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <OutlinedInput
                    {...field}
                    id="name"
                    type="name"
                    placeholder="Escuela de ..."
                    autoComplete="name"
                    error={errors.name ? true : false}
                    size="small"
                  />
                )}
              />
              {errors.name && (
                <FormHelperText error>{errors.name.message}</FormHelperText>
              )}
            </FormGrid>
          </Grid>
          {/* Aquí puedes añadir el formulario */}
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" color="error" onClick={closeEscuelaDialog}>
            Cerrar
          </Button>
          <Button variant="outlined" type="submit">
            Crear
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
