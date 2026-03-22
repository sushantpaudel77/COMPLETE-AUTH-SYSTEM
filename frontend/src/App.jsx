import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Verify from './pages/Verify';
import { ToastContainer } from 'react-toastify';
import VerifyOTP from './pages/VerifyOTP';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Register from './pages/Register';
import { AppData } from './context/AppContext';
import Loading from './loading';
import Dashboard from './pages/Dashboard';

const App = () => {
  const { isAuth, loading } = AppData();
  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <BrowserRouter>
          <Routes>
            <Route path="/" element={isAuth ? <Home /> : <Login />} />
            <Route path="/login" element={isAuth ? <Home /> : <Login />} />
            <Route path="/verifyOTP" element={isAuth ? <Home /> : <VerifyOTP />} />
            <Route path="/token/:token" element={<Verify />} />
            <Route path="/forgot-password" element={isAuth ? <Home /> : <ForgotPassword />} />
            <Route path="/register" element={isAuth ? <Home /> : <Register />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />
            <Route path="/dashboard" element={isAuth ? <Dashboard /> : <Login />} />
          </Routes>
          <ToastContainer />
        </BrowserRouter>
      )}
    </>
  );
};

export default App;
