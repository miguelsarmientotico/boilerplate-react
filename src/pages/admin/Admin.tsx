import { Route, Routes } from 'react-router-dom';
import Main from './main/Main';

function Admin() {
  return (
    <>
      <Routes>
        <Route path={`/*`} element={<Main />} />
      </Routes>
    </>
  );
}

export default Admin;
