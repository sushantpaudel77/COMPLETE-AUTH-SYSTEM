import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { server } from '../main';
import { toast } from 'react-toastify';
import axios from 'axios';

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [btnLoading, setBtnLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setBtnLoading(true);
    try {
      const { data } = await axios.post(`${server}/api/v1/reset-password/${token}`, {
        password,
      });
      toast.success(data.message);
      navigate('/login', { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong');
    } finally {
      setBtnLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-2 px-5">
        <p className="text-gray-600">Invalid reset link.</p>
        <Link to="/login" className="text-indigo-600 hover:underline">
          Back to login
        </Link>
      </div>
    );
  }

  return (
    <section className="text-gray-600 body-font">
      <div className="min-h-screen px-5 mx-auto flex items-center justify-center">
        <form
          onSubmit={submitHandler}
          className="lg:w-2/6 md:w-1/2 bg-gray-100 rounded-lg p-8 flex flex-col w-full"
        >
          <h2 className="text-gray-900 text-lg font-medium title-font mb-2">Set new password</h2>
          <p className="text-sm text-gray-500 mb-5">Choose a strong password for your account.</p>

          <div className="relative mb-4">
            <label htmlFor="password" className="leading-7 text-sm text-gray-600">
              New password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          <div className="relative mb-4">
            <label htmlFor="confirmPassword" className="leading-7 text-sm text-gray-600">
              Confirm password
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          <button
            type="submit"
            className="text-white bg-indigo-500 border-0 py-2 px-8 focus:outline-none hover:bg-indigo-600 rounded text-lg"
            disabled={btnLoading}
          >
            {btnLoading ? 'Updating...' : 'Reset password'}
          </button>

          <Link to="/login" className="text-xs text-indigo-600 mt-4 hover:underline">
            Back to login
          </Link>
        </form>
      </div>
    </section>
  );
};

export default ResetPassword;
