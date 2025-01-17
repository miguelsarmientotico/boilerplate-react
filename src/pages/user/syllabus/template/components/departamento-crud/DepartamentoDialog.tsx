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
import { useDepartamentoContext } from '../../context';

import { styled } from '@mui/system';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { z } from '@/utils/zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Departamento, DepartamentoDefault } from '../../model';

const FormGrid = styled(Grid)(() => ({
  display: 'flex',
  flexDirection: 'column',
}));

const schema = z
  .object({
    name: z.string().min(1, { message: 'El campo no puede estar vacio' }),
  })
  .required();

export default function DepartamentoDialog() {
  const { state, closeDepartamentoDialog } = useDepartamentoContext();
  const {
    control,
    handleSubmit,
    reset,
    register,
    setValue,
    formState: { errors },
  } = useForm<Departamento>({
    resolver: zodResolver(schema),
    defaultValues: DepartamentoDefault,
  });

  useEffect(() => {
    setValue('id', state.contentDepartamentoDialog.id);
    setValue('name', state.contentDepartamentoDialog.name);
  }, [state.operationDepartamentoDialog]);

  const onSubmit: SubmitHandler<Departamento> = async (data) => {
    if (state.operationDepartamentoDialog === 'CREATE') {
      console.log('createDialog correct', data);
      //llamado al servicio de creacion
    } else if (state.operationDepartamentoDialog === 'UPDATE') {
      console.log('update', data);
      //llamado al servicio de actualizacion
    }
    closeDepartamentoDialog();
  };

  return (
    <Dialog
      open={state.isOpenDepartamentoDialog}
      onClose={closeDepartamentoDialog}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>
          {state.operationDepartamentoDialog === 'CREATE'
            ? 'Crear'
            : 'Actualizar'}{' '}
          Departamento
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
                    placeholder="Departamento de ..."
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
            onClick={closeDepartamentoDialog}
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
