import { Route, Routes } from 'react-router-dom';
import Main from './main/Main';
import Syllabus from './syllabus/Syllabus';

function User() {
  return (
    <>
      <Routes>
        <Route path={`main/*`} element={<Main />} />
        <Route path={`syllabus/*`} element={<Syllabus />} />
      </Routes>
    </>
  );
}

export default User;
