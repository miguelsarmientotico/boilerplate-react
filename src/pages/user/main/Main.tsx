import { Route, Routes } from 'react-router-dom';
import Dashboard from './dashboard/Dashboard';

function Main() {
  return (
    <>
      <Routes>
        <Route path={`dashboard/*`} element={<Dashboard />} />
      </Routes>
    </>
  );
}

export default Main;
