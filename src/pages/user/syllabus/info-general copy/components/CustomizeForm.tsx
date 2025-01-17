import React from 'react';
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
import { styled } from '@mui/system';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from '@/utils/zod';
import Box from '@mui/material/Box';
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

export default function CustomizeForm() {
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

  const onSubmit: SubmitHandler<Test> = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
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
            <FormHelperText error>{errors.description.message}</FormHelperText>
          )}
        </FormGrid>
        <Box
          sx={[
            {
              display: 'flex',
              flexDirection: { xs: 'column-reverse', sm: 'row' },
              alignItems: 'end',
              flexGrow: 1,
              gap: 1,
              pb: { xs: 12, sm: 0 },
              mt: { xs: 2, sm: 0 },
              mb: '60px',
              justifyContent: 'flex-end',
            },
          ]}
        >
          <Button
            variant="outlined"
            type="submit"
            sx={{ width: { xs: '100%', sm: 'fit-content' } }}
          >
            Guardar
          </Button>
        </Box>
      </Grid>
    </form>
  );
}
