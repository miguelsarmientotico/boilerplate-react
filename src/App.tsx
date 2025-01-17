import './App.css';
import { Suspense } from 'react';
import { Provider } from 'react-redux';
import store from '@/infrastructure/data/redux/store';
import { Route, BrowserRouter, Routes } from 'react-router-dom';
import AppTheme from './shared/theme/AppTheme';
import Public from './pages/public/Public';
import Admin from './pages/admin/Admin';
import User from './pages/user/User';

function App() {
  return (
    <>
      <Provider store={store}>
        <Suspense fallback={<>Cargando</>}>
          <AppTheme>
            <BrowserRouter>
              <Routes>
                <Route path={`/*`} element={<Public />} />
                <Route path={`/admin/*`} element={<Admin />} />
                <Route path={`/user/*`} element={<User />} />
              </Routes>
            </BrowserRouter>
          </AppTheme>
        </Suspense>
      </Provider>
    </>
  );
}

export default App;
