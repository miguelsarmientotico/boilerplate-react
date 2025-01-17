import React, {
  createContext,
  useReducer,
  useContext,
  ReactNode,
  Dispatch,
} from 'react';
import { Universidad, UniversidadDefault } from '../model';

// Definimos los tipos de estado y acciones
interface State {
  isOpenUniversidadDialog: boolean;
  isOpenUniversidadDeleteDialog: boolean;
  contentUniversidadDialog: Universidad;
  operationUniversidadDialog: 'CREATE' | 'UPDATE' | 'DELETE' | 'NONE';
}

type Action =
  | { type: 'OPEN_CREATE_DEPARTAMENTO_DIALOG' }
  | { type: 'OPEN_UPDATE_DEPARTAMENTO_DIALOG'; payload: Universidad }
  | { type: 'CLOSE_DEPARTAMENTO_DIALOG' }
  | { type: 'OPEN_DELETE_DEPARTAMENTO_DIALOG'; payload: Universidad }
  | { type: 'CLOSE_DELETE_DEPARTAMENTO_DIALOG' };

// Definimos el estado inicial
const initialState: State = {
  isOpenUniversidadDialog: false,
  isOpenUniversidadDeleteDialog: false,
  contentUniversidadDialog: UniversidadDefault,
  operationUniversidadDialog: 'NONE',
};

// Reducer para manejar las actualizaciones del estado
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'OPEN_CREATE_DEPARTAMENTO_DIALOG':
      return {
        ...state,
        isOpenUniversidadDialog: true,
        contentUniversidadDialog: UniversidadDefault,
        operationUniversidadDialog: 'CREATE',
      };
    case 'OPEN_UPDATE_DEPARTAMENTO_DIALOG':
      return {
        ...state,
        isOpenUniversidadDialog: true,
        contentUniversidadDialog: action.payload,
        operationUniversidadDialog: 'UPDATE',
      };
    case 'CLOSE_DEPARTAMENTO_DIALOG':
      return {
        ...state,
        isOpenUniversidadDialog: false,
        contentUniversidadDialog: UniversidadDefault,
        operationUniversidadDialog: 'NONE',
      };
    case 'OPEN_DELETE_DEPARTAMENTO_DIALOG':
      return {
        ...state,
        isOpenUniversidadDeleteDialog: true,
        contentUniversidadDialog: action.payload,
        operationUniversidadDialog: 'DELETE',
      };
    case 'CLOSE_DELETE_DEPARTAMENTO_DIALOG':
      return {
        ...state,
        isOpenUniversidadDeleteDialog: false,
        operationUniversidadDialog: 'NONE',
      };
    default:
      return state;
  }
};

// Creamos el contexto con tipos
interface UniversidadContextProps {
  state: State;
  dispatch: Dispatch<Action>;
  openCreateUniversidadDialog: () => void;
  openUpdateUniversidadDialog: (departamento: Universidad) => void;
  closeUniversidadDialog: () => void;
  openDeleteUniversidadDialog: (departamento: Universidad) => void;
  closeDeleteUniversidadDialog: () => void;
}

const UniversidadContext = createContext<UniversidadContextProps | undefined>(
  undefined,
);

// Provider para envolver la aplicación y compartir el estado global
interface UniversidadProviderProps {
  children: ReactNode;
}

export const UniversidadProvider: React.FC<UniversidadProviderProps> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const openCreateUniversidadDialog = () => {
    dispatch({ type: 'OPEN_CREATE_DEPARTAMENTO_DIALOG' });
  };
  const openUpdateUniversidadDialog = (content: Universidad) => {
    dispatch({ type: 'OPEN_UPDATE_DEPARTAMENTO_DIALOG', payload: content });
  };
  const closeUniversidadDialog = () => {
    dispatch({ type: 'CLOSE_DEPARTAMENTO_DIALOG' });
  };
  const openDeleteUniversidadDialog = (content: Universidad) => {
    dispatch({ type: 'OPEN_DELETE_DEPARTAMENTO_DIALOG', payload: content });
  };
  const closeDeleteUniversidadDialog = () => {
    dispatch({ type: 'CLOSE_DELETE_DEPARTAMENTO_DIALOG' });
  };

  return (
    <UniversidadContext.Provider
      value={{
        state,
        dispatch,
        openCreateUniversidadDialog,
        openUpdateUniversidadDialog,
        closeUniversidadDialog,
        openDeleteUniversidadDialog,
        closeDeleteUniversidadDialog,
      }}
    >
      {children}
    </UniversidadContext.Provider>
  );
};

// hook personalizado para acceder al contexto más fácilmente
export const useUniversidadContext = () => {
  const context = useContext(UniversidadContext);
  if (!context) {
    throw new Error(
      'useUniversidadContext debe ser usado dentro de un UniversidadProvider',
    );
  }
  return context;
};
