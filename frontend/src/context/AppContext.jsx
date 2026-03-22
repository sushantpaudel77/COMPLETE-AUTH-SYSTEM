import { useEffect, useState, createContext, useContext } from 'react';
import api from '../apiInterceptor';
import { toast } from 'react-toastify';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isAuth, setIsAuth] = useState(false);

  /**
   * @param {{ silent?: boolean }} opts - silent=true: don't toggle global `loading` (keeps Router mounted).
   *        Use after login/OTP so the app shell doesn't unmount and break navigation to Home.
   */
  async function fetchUser(opts = {}) {
    const silent = opts.silent === true;
    if (!silent) setLoading(true);
    try {
      const { data } = await api.get('/api/v1/me');
      // Backend returns { user, sessionInfo } from myProfile
      const profile = data?.user ?? data;
      setUser(profile);
      setIsAuth(true);
    } catch {
      setUser(null);
      setIsAuth(false);
    } finally {
      if (!silent) setLoading(false);
    }
  }

  async function logoutUser(navigate) {
    try {
      const { data } = await api.post('/api/v1/logout');
      toast.success(data.message);
      setIsAuth(false);
      setUser(null);
      navigate('/login');
    } catch {
      toast.error('Something went wrong');
    }
  }

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <AppContext.Provider
      value={{ setIsAuth, isAuth, user, setUser, loading, logoutUser, fetchUser }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const AppData = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('AppData must be used within an AppProvider');
  return context;
};
