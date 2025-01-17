import { useContext } from 'react';
import DialogFormContext from './DialogFormContext';

interface DialogFormType {
  isOpen: boolean;
  openDialog: (id: number) => void;
  closeDialog: () => void;
  dialogData: number | null;
}

const useDialog = (): DialogFormType => {
  const context = useContext(DialogFormContext);
  if (!context)
    throw new Error('useDialog debe ser usado dentro de un DialogProvider');
  return context;
};

export default useDialog;
