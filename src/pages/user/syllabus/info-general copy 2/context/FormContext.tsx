import React, {
  createContext,
  useReducer,
  useContext,
  ReactNode,
  Dispatch,
} from 'react';
import { Test, TestDefault } from '../model/test.model';

// Definimos los tipos de estado y acciones
interface State {
  isOpen: boolean;
  content: Test;
  operation: 'CREATE' | 'UPDATE' | 'NONE';
}

type Action =
  | { type: 'CREATE_DIALOG' }
  | { type: 'UPDATE_DIALOG'; payload: Test }
  | { type: 'CLOSE_DIALOG' };

// Definimos el estado inicial
const initialState: State = {
  isOpen: false,
  content: TestDefault,
  operation: 'NONE',
};

// Reducer para manejar las actualizaciones del estado
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'CREATE_DIALOG':
      return {
        ...state,
        isOpen: true,
        content: TestDefault,
        operation: 'CREATE',
      };
    case 'UPDATE_DIALOG':
      return {
        ...state,
        isOpen: true,
        content: action.payload,
        operation: 'UPDATE',
      };
    case 'CLOSE_DIALOG':
      return {
        ...state,
        isOpen: false,
        content: TestDefault,
        operation: 'NONE',
      };
    default:
      return state;
  }
};

// Creamos el contexto con tipos
interface ContextProps {
  state: State;
  dispatch: Dispatch<Action>;
  openDialogCreate: () => void; // Método para abrir el diálogo
  openDialogUpdate: (test: Test) => void; // Método para abrir el diálogo
  closeDialog: () => void;
}

const FormContext = createContext<ContextProps | undefined>(undefined);

// Provider para envolver la aplicación y compartir el estado global
interface FormProviderProps {
  children: ReactNode;
}

export const FormProvider: React.FC<FormProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const openDialogCreate = () => {
    dispatch({ type: 'CREATE_DIALOG' });
  };

  const openDialogUpdate = (content: Test) => {
    console.log('content', content);
    dispatch({ type: 'UPDATE_DIALOG', payload: content });
  };

  // función para cerrar el diálogo
  const closeDialog = () => {
    dispatch({ type: 'CLOSE_DIALOG' });
  };

  return (
    <FormContext.Provider
      value={{
        state,
        dispatch,
        openDialogCreate,
        openDialogUpdate,
        closeDialog,
      }}
    >
      {children}
    </FormContext.Provider>
  );
};

// hook personalizado para acceder al contexto más fácilmente
export const useFormContext = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormContext debe ser usado dentro de un FormProvider');
  }
  return context;
};
