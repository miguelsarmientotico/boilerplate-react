import React, { ReactNode, useState } from 'react';
import DialogFormContext from './DialogFormContext';

interface DialogFormType {
  isOpen: boolean;
  openDialog: (id: number) => void;
  closeDialog: () => void;
  dialogData: number;
}

interface PropsDialogFormProvider {
  children: ReactNode;
}

const DialogFormProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [dialogData, setDialogData] = useState<number>(0);

  const openDialog = (id: number) => {
    console.log('openDialog called with message:', id); // Depuración
    setDialogData(id);
    setIsOpen(true);
  };

  const closeDialog = () => {
    setIsOpen(false);
    setDialogData(0);
  };

  return (
    <DialogFormContext.Provider
      value={{ isOpen, dialogData, openDialog, closeDialog }}
    >
      {children}
    </DialogFormContext.Provider>
  );
};

export default DialogFormProvider;
