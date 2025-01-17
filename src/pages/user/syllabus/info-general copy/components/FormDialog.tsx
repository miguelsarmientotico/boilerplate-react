import {
  Button,
  Checkbox,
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
import React, { useContext, useEffect } from 'react';
import { useFormContext } from '../context/FormContext';

import { Box, styled } from '@mui/system';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { z } from '@/utils/zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Test, TestDefault } from '../model/test.model';

const FormGrid = styled(Grid)(() => ({
  display: 'flex',
  flexDirection: 'column',
}));

const schema = z
  .object({
    name: z.string().min(1, { message: 'El campo no puede estar vacio' }),
    description: z.string().min(1),
  })
  .required();

export default function FormDialog() {
  const { state, closeDialog } = useFormContext();
  const {
    control,
    handleSubmit,
    reset,
    register,
    setValue,
    formState: { errors },
  } = useForm<Test>({
    resolver: zodResolver(schema),
    defaultValues: TestDefault,
  });

  useEffect(() => {
    setValue('name', state.content.name);
    setValue('description', state.content.description);
  }, [state.operation]);

  const onSubmit: SubmitHandler<Test> = async (data) => {
    if (state.operation === 'CREATE') {
      console.log('create', data);
      //llamado al servicio de creacion
    } else if (state.operation === 'UPDATE') {
      console.log('update', data);
      //llamado al servicio de actualizacion
    }
    closeDialog();
  };

  return (
    <Dialog open={state.isOpen} onClose={closeDialog}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>Usuario</DialogTitle>
        <DialogContent>
          <Grid container spacing={3}>
            <FormGrid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <FormLabel htmlFor="name" required>
                nombre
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
                    placeholder="John"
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
            <FormGrid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <FormLabel htmlFor="description" required>
                descripcion
              </FormLabel>
              <Controller
                name="description"
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <OutlinedInput
                    {...field}
                    id="description"
                    type="description"
                    placeholder="John"
                    autoComplete="description"
                    error={errors.description ? true : false}
                    size="small"
                  />
                )}
              />
              {errors.description && (
                <FormHelperText error>
                  {errors.description.message}
                </FormHelperText>
              )}
            </FormGrid>
          </Grid>
          {/* Aquí puedes añadir el formulario */}
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" color="error" onClick={closeDialog}>
            Cerrar
          </Button>
          <Button variant="outlined" type="submit">
            Guardar
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
