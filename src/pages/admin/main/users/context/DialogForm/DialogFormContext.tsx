import { createContext, useState } from 'react';

interface DialogFormType {
  isOpen: boolean;
  openDialog: (id: number) => void;
  closeDialog: () => void;
  dialogData: number;
}

const DialogFormContext = createContext<DialogFormType | undefined>(undefined);

export default DialogFormContext;
