import React, {
  createContext,
  useReducer,
  useContext,
  ReactNode,
  Dispatch,
} from 'react';
import { Facultad, FacultadDefault } from '../model';

// Definimos los tipos de estado y acciones
interface State {
  isOpenFacultadDialog: boolean;
  isOpenFacultadDeleteDialog: boolean;
  contentFacultadDialog: Facultad;
  operationFacultadDialog: 'CREATE' | 'UPDATE' | 'DELETE' | 'NONE';
}

type Action =
  | { type: 'OPEN_CREATE_FACULTAD_DIALOG' }
  | { type: 'OPEN_UPDATE_FACULTAD_DIALOG'; payload: Facultad }
  | { type: 'CLOSE_FACULTAD_DIALOG' }
  | { type: 'OPEN_DELETE_FACULTAD_DIALOG'; payload: Facultad }
  | { type: 'CLOSE_DELETE_FACULTAD_DIALOG' };

// Definimos el estado inicial
const initialState: State = {
  isOpenFacultadDialog: false,
  isOpenFacultadDeleteDialog: false,
  contentFacultadDialog: FacultadDefault,
  operationFacultadDialog: 'NONE',
};

// Reducer para manejar las actualizaciones del estado
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'OPEN_CREATE_FACULTAD_DIALOG':
      return {
        ...state,
        isOpenFacultadDialog: true,
        contentFacultadDialog: FacultadDefault,
        operationFacultadDialog: 'CREATE',
      };
    case 'OPEN_UPDATE_FACULTAD_DIALOG':
      return {
        ...state,
        isOpenFacultadDialog: true,
        contentFacultadDialog: action.payload,
        operationFacultadDialog: 'UPDATE',
      };
    case 'CLOSE_FACULTAD_DIALOG':
      return {
        ...state,
        isOpenFacultadDialog: false,
        contentFacultadDialog: FacultadDefault,
        operationFacultadDialog: 'NONE',
      };
    case 'OPEN_DELETE_FACULTAD_DIALOG':
      return {
        ...state,
        isOpenFacultadDeleteDialog: true,
        contentFacultadDialog: action.payload,
        operationFacultadDialog: 'DELETE',
      };
    case 'CLOSE_DELETE_FACULTAD_DIALOG':
      return {
        ...state,
        isOpenFacultadDeleteDialog: false,
        operationFacultadDialog: 'NONE',
      };
    default:
      return state;
  }
};

// Creamos el contexto con tipos
interface FacultadContextProps {
  state: State;
  dispatch: Dispatch<Action>;
  openCreateFacultadDialog: () => void;
  openUpdateFacultadDialog: (facultad: Facultad) => void;
  closeFacultadDialog: () => void;
  openDeleteFacultadDialog: (facultad: Facultad) => void;
  closeDeleteFacultadDialog: () => void;
}

const FacultadContext = createContext<FacultadContextProps | undefined>(
  undefined,
);

// Provider para envolver la aplicación y compartir el estado global
interface FacultadProviderProps {
  children: ReactNode;
}

export const FacultadProvider: React.FC<FacultadProviderProps> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const openCreateFacultadDialog = () => {
    dispatch({ type: 'OPEN_CREATE_FACULTAD_DIALOG' });
  };
  const openUpdateFacultadDialog = (content: Facultad) => {
    dispatch({ type: 'OPEN_UPDATE_FACULTAD_DIALOG', payload: content });
  };
  const closeFacultadDialog = () => {
    dispatch({ type: 'CLOSE_FACULTAD_DIALOG' });
  };
  const openDeleteFacultadDialog = (content: Facultad) => {
    console.log('entro en facultad');
    dispatch({ type: 'OPEN_DELETE_FACULTAD_DIALOG', payload: content });
  };
  const closeDeleteFacultadDialog = () => {
    console.log('close delete dialog');
    dispatch({ type: 'CLOSE_DELETE_FACULTAD_DIALOG' });
  };

  return (
    <FacultadContext.Provider
      value={{
        state,
        dispatch,
        openCreateFacultadDialog,
        openUpdateFacultadDialog,
        closeFacultadDialog,
        openDeleteFacultadDialog,
        closeDeleteFacultadDialog,
      }}
    >
      {children}
    </FacultadContext.Provider>
  );
};

// hook personalizado para acceder al contexto más fácilmente
export const useFacultadContext = () => {
  const context = useContext(FacultadContext);
  if (!context) {
    throw new Error(
      'useFacultadContext debe ser usado dentro de un FacultadProvider',
    );
  }
  return context;
};
