import React, {
  createContext,
  useReducer,
  useContext,
  ReactNode,
  Dispatch,
} from 'react';
import {
  Facultad,
  FacultadDefault,
  Escuela,
  EscuelaDefault,
  Departamento,
  DepartamentoDefault,
} from '../model';

// Definimos los tipos de estado y acciones
interface State {
  isOpenFacultadForm: boolean;
  contentFacultadForm: Facultad;
  operationFacultadForm: 'CREATE' | 'UPDATE' | 'DELETE' | 'NONE';
  isOpenEscuelaForm: boolean;
  contentEscuelaForm: Escuela;
  operationEscuelaForm: 'CREATE' | 'UPDATE' | 'DELETE' | 'NONE';
  isOpenDepartamentoForm: boolean;
  contentDepartamentoForm: Departamento;
  operationDepartamentoForm: 'CREATE' | 'UPDATE' | 'DELETE' | 'NONE';
}

type Action =
  | { type: 'CREATE_FACULTAD_DIALOG' }
  | { type: 'UPDATE_FACULTAD_DIALOG'; payload: Facultad }
  | { type: 'DELETE_FACULTAD_DIALOG' }
  | { type: 'CLOSE_FACULTAD_DIALOG' }
  | { type: 'CREATE_ESCUELA_DIALOG' }
  | { type: 'UPDATE_ESCUELA_DIALOG'; payload: Escuela }
  | { type: 'DELETE_ESCUELA_DIALOG' }
  | { type: 'CLOSE_ESCUELA_DIALOG' }
  | { type: 'CREATE_DEPARTAMENTO_DIALOG' }
  | { type: 'UPDATE_DEPARTAMENTO_DIALOG'; payload: Departamento }
  | { type: 'DELETE_DEPARTAMENTO_DIALOG' }
  | { type: 'CLOSE_DEPARTAMENTO_DIALOG' };

// Definimos el estado inicial
const initialState: State = {
  isOpenFacultadForm: false,
  contentFacultadForm: FacultadDefault,
  operationFacultadForm: 'NONE',
  isOpenEscuelaForm: false,
  contentEscuelaForm: EscuelaDefault,
  operationEscuelaForm: 'NONE',
  isOpenDepartamentoForm: false,
  contentDepartamentoForm: DepartamentoDefault,
  operationDepartamentoForm: 'NONE',
};

// Reducer para manejar las actualizaciones del estado
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'CREATE_FACULTAD_DIALOG':
      return {
        ...state,
        isOpenFacultadForm: true,
        contentFacultadForm: FacultadDefault,
        operationFacultadForm: 'CREATE',
      };
    case 'UPDATE_FACULTAD_DIALOG':
      return {
        ...state,
        isOpenFacultadForm: true,
        contentFacultadForm: action.payload,
        operationFacultadForm: 'UPDATE',
      };
    case 'CLOSE_FACULTAD_DIALOG':
      return {
        ...state,
        isOpenFacultadForm: false,
        contentFacultadForm: FacultadDefault,
        operationFacultadForm: 'NONE',
      };
    case 'CREATE_ESCUELA_DIALOG':
      return {
        ...state,
        isOpenEscuelaForm: true,
        contentEscuelaForm: EscuelaDefault,
        operationEscuelaForm: 'CREATE',
      };
    case 'UPDATE_ESCUELA_DIALOG':
      return {
        ...state,
        isOpenEscuelaForm: true,
        contentEscuelaForm: action.payload,
        operationEscuelaForm: 'UPDATE',
      };
    case 'CLOSE_ESCUELA_DIALOG':
      return {
        ...state,
        isOpenEscuelaForm: false,
        contentEscuelaForm: EscuelaDefault,
        operationEscuelaForm: 'NONE',
      };
    case 'CREATE_DEPARTAMENTO_DIALOG':
      return {
        ...state,
        isOpenDepartamentoForm: true,
        contentDepartamentoForm: DepartamentoDefault,
        operationDepartamentoForm: 'CREATE',
      };
    case 'UPDATE_DEPARTAMENTO_DIALOG':
      return {
        ...state,
        isOpenDepartamentoForm: true,
        contentDepartamentoForm: action.payload,
        operationDepartamentoForm: 'UPDATE',
      };
    case 'CLOSE_DEPARTAMENTO_DIALOG':
      return {
        ...state,
        isOpenDepartamentoForm: false,
        contentDepartamentoForm: DepartamentoDefault,
        operationDepartamentoForm: 'NONE',
      };
    default:
      return state;
  }
};

// Creamos el contexto con tipos
interface InfoGeneralContextProps {
  state: State;
  dispatch: Dispatch<Action>;
  openDialogFacultadCreate: () => void;
  openDialogFacultadUpdate: (facultad: Facultad) => void;
  closeDialogFacultad: () => void;
  openDialogEscuelaCreate: () => void;
  openDialogEscuelaUpdate: (escuela: Escuela) => void;
  closeDialogEscuela: () => void;
  openDialogDepartamentoCreate: () => void;
  openDialogDepartamentoUpdate: (departamento: Departamento) => void;
  closeDialogDepartamento: () => void;
}

const InfoGeneralContext = createContext<InfoGeneralContextProps | undefined>(
  undefined,
);

// Provider para envolver la aplicación y compartir el estado global
interface InfoGeneralProviderProps {
  children: ReactNode;
}

export const InfoGeneralProvider: React.FC<InfoGeneralProviderProps> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const openDialogFacultadCreate = () => {
    dispatch({ type: 'CREATE_FACULTAD_DIALOG' });
  };
  const openDialogFacultadUpdate = (content: Facultad) => {
    console.log('content', content);
    dispatch({ type: 'UPDATE_FACULTAD_DIALOG', payload: content });
  };
  const closeDialogFacultad = () => {
    dispatch({ type: 'CLOSE_FACULTAD_DIALOG' });
  };

  const openDialogEscuelaCreate = () => {
    dispatch({ type: 'CREATE_ESCUELA_DIALOG' });
  };
  const openDialogEscuelaUpdate = (content: Escuela) => {
    console.log('content', content);
    dispatch({ type: 'UPDATE_ESCUELA_DIALOG', payload: content });
  };
  const closeDialogEscuela = () => {
    dispatch({ type: 'CLOSE_ESCUELA_DIALOG' });
  };

  const openDialogDepartamentoCreate = () => {
    dispatch({ type: 'CREATE_DEPARTAMENTO_DIALOG' });
  };
  const openDialogDepartamentoUpdate = (content: Departamento) => {
    console.log('content', content);
    dispatch({ type: 'UPDATE_DEPARTAMENTO_DIALOG', payload: content });
  };
  const closeDialogDepartamento = () => {
    dispatch({ type: 'CLOSE_DEPARTAMENTO_DIALOG' });
  };

  return (
    <InfoGeneralContext.Provider
      value={{
        state,
        dispatch,
        openDialogFacultadCreate,
        openDialogFacultadUpdate,
        closeDialogFacultad,
        openDialogEscuelaCreate,
        openDialogEscuelaUpdate,
        closeDialogEscuela,
        openDialogDepartamentoCreate,
        openDialogDepartamentoUpdate,
        closeDialogDepartamento,
      }}
    >
      {children}
    </InfoGeneralContext.Provider>
  );
};

// hook personalizado para acceder al contexto más fácilmente
export const useInfoGeneralContext = () => {
  const context = useContext(InfoGeneralContext);
  if (!context) {
    throw new Error(
      'useInfoGeneralContext debe ser usado dentro de un InfoGeneralProvider',
    );
  }
  return context;
};
