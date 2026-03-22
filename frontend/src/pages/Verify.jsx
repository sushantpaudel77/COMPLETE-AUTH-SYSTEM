import axios from 'axios';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { server } from '../main';
import Loading from '../loading';

const Verify = () => {
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const params = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  async function verifyUser() {
    try {
      const { data } = await axios.get(`${server}/api/v1/verify/${params.token}`);
      setSuccessMessage(data.message);
      setTimeout(() => navigate('/login'), 2000); 
    } catch (error) {
      const message = error?.response?.data?.message || error.message || 'Verification failed';
      setErrorMessage(message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    verifyUser();
  }, []);

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <div className="w-50 m-auto mt-48">
          {successMessage && <p className="text-green-500 text-2xl">{successMessage}</p>}
          {errorMessage && <p className="text-red-500 text-2xl">{errorMessage}</p>}
        </div>
      )}
    </>
  );
};

export default Verify;
