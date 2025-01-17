/*
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import { AppStore } from '@/redux/store';
import { Roles } from '@/models/role.type';
import { PublicRoutes } from '@/pages/routes/routes';

interface Props {
  role: Roles;
}

function RoleGuard({ role }: Props) {
  const userState = useSelector((store: AppStore) => store.user);
  console.log('role guard');
  debugger;
  return userState.role === role ? (
    <Outlet />
  ) : (
    <Navigate replace to={PublicRoutes.LOGIN} />
  );
}
export default RoleGuard;

*/
