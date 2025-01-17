import {
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControlLabel,
  FormLabel,
  OutlinedInput,
  TextField,
} from '@mui/material';
import Grid from '@mui/material/Grid2';
import React from 'react';
import useDialog from '../context/DialogForm/useDialog';
import { styled } from '@mui/system';

const FormGrid = styled(Grid)(() => ({
  display: 'flex',
  flexDirection: 'column',
}));

export default function FormDialog() {
  const { isOpen, dialogData, closeDialog } = useDialog();
  console.log('Dialog state - isOpen:', isOpen, 'message:', dialogData); // Depuración
  return (
    <Dialog open={isOpen} onClose={closeDialog}>
      <DialogTitle>Usuario</DialogTitle>
      <DialogContent>
        <Grid container spacing={3}>
          <FormGrid size={{ xs: 12, md: 6 }}>
            <FormLabel htmlFor="first-name" required>
              First name
            </FormLabel>
            <OutlinedInput
              id="first-name"
              name="first-name"
              type="name"
              placeholder="John"
              autoComplete="first name"
              required
              size="small"
            />
          </FormGrid>
          <FormGrid size={{ xs: 12, md: 6 }}>
            <FormLabel htmlFor="last-name" required>
              Last name
            </FormLabel>
            <OutlinedInput
              id="last-name"
              name="last-name"
              type="last-name"
              placeholder="Snow"
              autoComplete="last name"
              required
              size="small"
            />
          </FormGrid>
          <FormGrid size={{ xs: 12 }}>
            <FormLabel htmlFor="address1" required>
              Address line 1
            </FormLabel>
            <OutlinedInput
              id="address1"
              name="address1"
              type="address1"
              placeholder="Street name and number"
              autoComplete="shipping address-line1"
              required
              size="small"
            />
          </FormGrid>
          <FormGrid size={{ xs: 12 }}>
            <FormLabel htmlFor="address2">Address line 2</FormLabel>
            <OutlinedInput
              id="address2"
              name="address2"
              type="address2"
              placeholder="Apartment, suite, unit, etc. (optional)"
              autoComplete="shipping address-line2"
              required
              size="small"
            />
          </FormGrid>
          <FormGrid size={{ xs: 6 }}>
            <FormLabel htmlFor="city" required>
              City
            </FormLabel>
            <OutlinedInput
              id="city"
              name="city"
              type="city"
              placeholder="New York"
              autoComplete="City"
              required
              size="small"
            />
          </FormGrid>
          <FormGrid size={{ xs: 6 }}>
            <FormLabel htmlFor="state" required>
              State
            </FormLabel>
            <OutlinedInput
              id="state"
              name="state"
              type="state"
              placeholder="NY"
              autoComplete="State"
              required
              size="small"
            />
          </FormGrid>
          <FormGrid size={{ xs: 6 }}>
            <FormLabel htmlFor="zip" required>
              Zip / Postal code
            </FormLabel>
            <OutlinedInput
              id="zip"
              name="zip"
              type="zip"
              placeholder="12345"
              autoComplete="shipping postal-code"
              required
              size="small"
            />
          </FormGrid>
          <FormGrid size={{ xs: 6 }}>
            <FormLabel htmlFor="country" required>
              Country
            </FormLabel>
            <OutlinedInput
              id="country"
              name="country"
              type="country"
              placeholder="United States"
              autoComplete="shipping country"
              required
              size="small"
            />
          </FormGrid>
          <FormGrid size={{ xs: 12 }}>
            <FormControlLabel
              control={<Checkbox name="saveAddress" value="yes" />}
              label="Use this address for payment details"
            />
          </FormGrid>
        </Grid>
        {/* Aquí puedes añadir el formulario */}
      </DialogContent>
      <DialogActions>
        <Button onClick={closeDialog}>Cerrar</Button>
        <Button
          onClick={() => {
            /* lógica de enviar el formulario */
          }}
        >
          Enviar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
