import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../apiInterceptor';
import { server } from '../main';
import { toast } from 'react-toastify';
import { AppData } from '../context/AppContext';

const VerifyOTP = () => {
  const [OTP, setOTP] = useState('');
  const [btnLoading, setBtnLoading] = useState(false);
  const { fetchUser } = AppData();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setBtnLoading(true);

    const email = localStorage.getItem('email');

    try {
      const { data } = await api.post(
        `${server}/api/v1/verify`,
        { email, OTP },
        {
          withCredentials: true,
        }
      );

      toast.success(data.message);
      localStorage.removeItem('email');
      await fetchUser();
      navigate('/');
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      setBtnLoading(false);
    }
  };

  return (
    <section className="text-gray-600 body-font">
      <div className="min-h-screen px-5 mx-auto flex items-center justify-center">
        <form
          onSubmit={submitHandler}
          className="lg:w-2/6 md:w-1/2 bg-gray-100 rounded-lg p-8 flex flex-col w-full"
        >
          <h2 className="text-gray-900 text-lg font-medium title-font mb-5">Verify using OTP</h2>

          <div className="relative mb-4">
            <label htmlFor="OTP" className="leading-7 text-sm text-gray-600">
              Otp
            </label>
            <input
              type="number"
              id="OTP"
              name="OTP"
              className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
              value={OTP}
              onChange={(e) => setOTP(e.target.value)}
              required
            />
          </div>

          <button
            className="text-white bg-indigo-500 border-0 py-2 px-8 focus:outline-none hover:bg-indigo-600 rounded text-lg"
            disabled={btnLoading}
          >
            {btnLoading ? 'Submitting...' : 'Verify OTP'}
          </button>

          <Link to={'/login'} className="text-xs text-gray-500 mt-3">
            go to login page
          </Link>
        </form>
      </div>
    </section>
  );
};

export default VerifyOTP;
