import React, {
  createContext,
  useReducer,
  useContext,
  ReactNode,
  Dispatch,
} from 'react';
import { Escuela, EscuelaDefault } from '../model';

// Definimos los tipos de estado y acciones
interface State {
  isOpenEscuelaDialog: boolean;
  isOpenEscuelaDeleteDialog: boolean;
  contentEscuelaDialog: Escuela;
  operationEscuelaDialog: 'CREATE' | 'UPDATE' | 'DELETE' | 'NONE';
}

type Action =
  | { type: 'OPEN_CREATE_ESCUELA_DIALOG' }
  | { type: 'OPEN_UPDATE_ESCUELA_DIALOG'; payload: Escuela }
  | { type: 'CLOSE_ESCUELA_DIALOG' }
  | { type: 'OPEN_DELETE_ESCUELA_DIALOG'; payload: Escuela }
  | { type: 'CLOSE_DELETE_ESCUELA_DIALOG' };

// Definimos el estado inicial
const initialState: State = {
  isOpenEscuelaDialog: false,
  isOpenEscuelaDeleteDialog: false,
  contentEscuelaDialog: EscuelaDefault,
  operationEscuelaDialog: 'NONE',
};

// Reducer para manejar las actualizaciones del estado
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'OPEN_CREATE_ESCUELA_DIALOG':
      return {
        ...state,
        isOpenEscuelaDialog: true,
        contentEscuelaDialog: EscuelaDefault,
        operationEscuelaDialog: 'CREATE',
      };
    case 'OPEN_UPDATE_ESCUELA_DIALOG':
      return {
        ...state,
        isOpenEscuelaDialog: true,
        contentEscuelaDialog: action.payload,
        operationEscuelaDialog: 'UPDATE',
      };
    case 'CLOSE_ESCUELA_DIALOG':
      return {
        ...state,
        isOpenEscuelaDialog: false,
        contentEscuelaDialog: EscuelaDefault,
        operationEscuelaDialog: 'NONE',
      };
    case 'OPEN_DELETE_ESCUELA_DIALOG':
      return {
        ...state,
        isOpenEscuelaDeleteDialog: true,
        contentEscuelaDialog: action.payload,
        operationEscuelaDialog: 'DELETE',
      };
    case 'CLOSE_DELETE_ESCUELA_DIALOG':
      return {
        ...state,
        isOpenEscuelaDeleteDialog: false,
        operationEscuelaDialog: 'NONE',
      };
    default:
      return state;
  }
};

// Creamos el contexto con tipos
interface EscuelaContextProps {
  state: State;
  dispatch: Dispatch<Action>;
  openCreateEscuelaDialog: () => void;
  openUpdateEscuelaDialog: (escuela: Escuela) => void;
  closeEscuelaDialog: () => void;
  openDeleteEscuelaDialog: (escuela: Escuela) => void;
  closeDeleteEscuelaDialog: () => void;
}

const EscuelaContext = createContext<EscuelaContextProps | undefined>(
  undefined,
);

// Provider para envolver la aplicación y compartir el estado global
interface EscuelaProviderProps {
  children: ReactNode;
}

export const EscuelaProvider: React.FC<EscuelaProviderProps> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const openCreateEscuelaDialog = () => {
    dispatch({ type: 'OPEN_CREATE_ESCUELA_DIALOG' });
  };
  const openUpdateEscuelaDialog = (content: Escuela) => {
    dispatch({ type: 'OPEN_UPDATE_ESCUELA_DIALOG', payload: content });
  };
  const closeEscuelaDialog = () => {
    dispatch({ type: 'CLOSE_ESCUELA_DIALOG' });
  };
  const openDeleteEscuelaDialog = (content: Escuela) => {
    console.log('delete escuela dialog');
    dispatch({ type: 'OPEN_DELETE_ESCUELA_DIALOG', payload: content });
  };
  const closeDeleteEscuelaDialog = () => {
    dispatch({ type: 'CLOSE_DELETE_ESCUELA_DIALOG' });
  };

  return (
    <EscuelaContext.Provider
      value={{
        state,
        dispatch,
        openCreateEscuelaDialog,
        openUpdateEscuelaDialog,
        closeEscuelaDialog,
        openDeleteEscuelaDialog,
        closeDeleteEscuelaDialog,
      }}
    >
      {children}
    </EscuelaContext.Provider>
  );
};

// hook personalizado para acceder al contexto más fácilmente
export const useEscuelaContext = () => {
  const context = useContext(EscuelaContext);
  if (!context) {
    throw new Error(
      'useEscuelaContext debe ser usado dentro de un EscuelaProvider',
    );
  }
  return context;
};
