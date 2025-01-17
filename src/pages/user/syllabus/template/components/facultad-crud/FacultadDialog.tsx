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
import { useFacultadContext } from '../../context';

import { styled } from '@mui/system';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { z } from '@/utils/zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Facultad, FacultadDefault } from '../../model';

const FormGrid = styled(Grid)(() => ({
  display: 'flex',
  flexDirection: 'column',
}));

const schema = z
  .object({
    name: z.string().min(1, { message: 'El campo no puede estar vacio' }),
  })
  .required();

export default function FacultadDialog() {
  const { state, closeFacultadDialog } = useFacultadContext();
  const {
    control,
    handleSubmit,
    reset,
    register,
    setValue,
    formState: { errors },
  } = useForm<Facultad>({
    resolver: zodResolver(schema),
    defaultValues: FacultadDefault,
  });

  useEffect(() => {
    setValue('id', state.contentFacultadDialog.id);
    setValue('name', state.contentFacultadDialog.name);
  }, [state.operationFacultadDialog]);

  const onSubmit: SubmitHandler<Facultad> = async (data) => {
    if (state.operationFacultadDialog === 'CREATE') {
      console.log('createDialog correct', data);
      //llamado al servicio de creacion
    } else if (state.operationFacultadDialog === 'UPDATE') {
      console.log('update', data);
      //llamado al servicio de actualizacion
    }
    closeFacultadDialog();
  };

  return (
    <Dialog open={state.isOpenFacultadDialog} onClose={closeFacultadDialog}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>
          {state.operationFacultadDialog === 'CREATE' ? 'Crear' : 'Actualizar'}{' '}
          Facultad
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
                    placeholder="Facultad de ..."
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
          <Button
            variant="outlined"
            color="error"
            onClick={closeFacultadDialog}
          >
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
