import React, {
  createContext,
  useReducer,
  useContext,
  ReactNode,
  Dispatch,
} from 'react';
import { Departamento, DepartamentoDefault } from '../model';

// Definimos los tipos de estado y acciones
interface State {
  isOpenDepartamentoDialog: boolean;
  isOpenDepartamentoDeleteDialog: boolean;
  contentDepartamentoDialog: Departamento;
  operationDepartamentoDialog: 'CREATE' | 'UPDATE' | 'DELETE' | 'NONE';
}

type Action =
  | { type: 'OPEN_CREATE_DEPARTAMENTO_DIALOG' }
  | { type: 'OPEN_UPDATE_DEPARTAMENTO_DIALOG'; payload: Departamento }
  | { type: 'CLOSE_DEPARTAMENTO_DIALOG' }
  | { type: 'OPEN_DELETE_DEPARTAMENTO_DIALOG'; payload: Departamento }
  | { type: 'CLOSE_DELETE_DEPARTAMENTO_DIALOG' };

// Definimos el estado inicial
const initialState: State = {
  isOpenDepartamentoDialog: false,
  isOpenDepartamentoDeleteDialog: false,
  contentDepartamentoDialog: DepartamentoDefault,
  operationDepartamentoDialog: 'NONE',
};

// Reducer para manejar las actualizaciones del estado
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'OPEN_CREATE_DEPARTAMENTO_DIALOG':
      return {
        ...state,
        isOpenDepartamentoDialog: true,
        contentDepartamentoDialog: DepartamentoDefault,
        operationDepartamentoDialog: 'CREATE',
      };
    case 'OPEN_UPDATE_DEPARTAMENTO_DIALOG':
      return {
        ...state,
        isOpenDepartamentoDialog: true,
        contentDepartamentoDialog: action.payload,
        operationDepartamentoDialog: 'UPDATE',
      };
    case 'CLOSE_DEPARTAMENTO_DIALOG':
      return {
        ...state,
        isOpenDepartamentoDialog: false,
        contentDepartamentoDialog: DepartamentoDefault,
        operationDepartamentoDialog: 'NONE',
      };
    case 'OPEN_DELETE_DEPARTAMENTO_DIALOG':
      return {
        ...state,
        isOpenDepartamentoDeleteDialog: true,
        contentDepartamentoDialog: action.payload,
        operationDepartamentoDialog: 'DELETE',
      };
    case 'CLOSE_DELETE_DEPARTAMENTO_DIALOG':
      return {
        ...state,
        isOpenDepartamentoDeleteDialog: false,
        operationDepartamentoDialog: 'NONE',
      };
    default:
      return state;
  }
};

// Creamos el contexto con tipos
interface DepartamentoContextProps {
  state: State;
  dispatch: Dispatch<Action>;
  openCreateDepartamentoDialog: () => void;
  openUpdateDepartamentoDialog: (departamento: Departamento) => void;
  closeDepartamentoDialog: () => void;
  openDeleteDepartamentoDialog: (departamento: Departamento) => void;
  closeDeleteDepartamentoDialog: () => void;
}

const DepartamentoContext = createContext<DepartamentoContextProps | undefined>(
  undefined,
);

// Provider para envolver la aplicación y compartir el estado global
interface DepartamentoProviderProps {
  children: ReactNode;
}

export const DepartamentoProvider: React.FC<DepartamentoProviderProps> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const openCreateDepartamentoDialog = () => {
    dispatch({ type: 'OPEN_CREATE_DEPARTAMENTO_DIALOG' });
  };
  const openUpdateDepartamentoDialog = (content: Departamento) => {
    dispatch({ type: 'OPEN_UPDATE_DEPARTAMENTO_DIALOG', payload: content });
  };
  const closeDepartamentoDialog = () => {
    dispatch({ type: 'CLOSE_DEPARTAMENTO_DIALOG' });
  };
  const openDeleteDepartamentoDialog = (content: Departamento) => {
    dispatch({ type: 'OPEN_DELETE_DEPARTAMENTO_DIALOG', payload: content });
  };
  const closeDeleteDepartamentoDialog = () => {
    dispatch({ type: 'CLOSE_DELETE_DEPARTAMENTO_DIALOG' });
  };

  return (
    <DepartamentoContext.Provider
      value={{
        state,
        dispatch,
        openCreateDepartamentoDialog,
        openUpdateDepartamentoDialog,
        closeDepartamentoDialog,
        openDeleteDepartamentoDialog,
        closeDeleteDepartamentoDialog,
      }}
    >
      {children}
    </DepartamentoContext.Provider>
  );
};

// hook personalizado para acceder al contexto más fácilmente
export const useDepartamentoContext = () => {
  const context = useContext(DepartamentoContext);
  if (!context) {
    throw new Error(
      'useDepartamentoContext debe ser usado dentro de un DepartamentoProvider',
    );
  }
  return context;
};
