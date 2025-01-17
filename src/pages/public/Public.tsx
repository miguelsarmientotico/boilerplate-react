import { Route, Routes } from 'react-router-dom';
import Login from './login/Login';
import Main from './main/Main';
import MarketingPage from './marketing-page/MarketingPage';
import Blog from './blog/Blog';
import Checkout from './checkout/Checkout';

function Public() {
  return (
    <>
      <Routes>
        <Route path={`/login`} element={<Login />} />
        <Route path={`/marketing`} element={<MarketingPage />} />
        <Route path={`/blog`} element={<Blog />} />
        <Route path={`/checkout`} element={<Checkout />} />
        <Route path={`/main/*`} element={<Main />} />
      </Routes>
    </>
  );
}

export default Public;
