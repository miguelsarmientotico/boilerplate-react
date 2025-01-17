import { Route, Routes } from 'react-router-dom';
import Hola from './hola/Hola';

function Main() {
  return (
    <>
      <Routes>
        <Route path={`/hola`} element={<Hola />} />
      </Routes>
    </>
  );
}

export default Main;
