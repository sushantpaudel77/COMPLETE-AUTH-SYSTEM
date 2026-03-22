import { useState } from 'react';
import { Link } from 'react-router-dom';
import { server } from '../main';
import { toast } from 'react-toastify';
import axios from 'axios';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [btnLoading, setBtnLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    setBtnLoading(true);
    try {
      const { data } = await axios.post(`${server}/api/v1/forgot-password`, { email });
      toast.success(data.message);
      setEmail('');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong');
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
          <h2 className="text-gray-900 text-lg font-medium title-font mb-2">Forgot password</h2>
          <p className="text-sm text-gray-500 mb-5">
            Enter your email and we&apos;ll send a reset link if an account exists.
          </p>

          <div className="relative mb-4">
            <label htmlFor="email" className="leading-7 text-sm text-gray-600">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="text-white bg-indigo-500 border-0 py-2 px-8 focus:outline-none hover:bg-indigo-600 rounded text-lg"
            disabled={btnLoading}
          >
            {btnLoading ? 'Sending...' : 'Send reset link'}
          </button>

          <Link to="/login" className="text-xs text-indigo-600 mt-4 hover:underline">
            Back to login
          </Link>
        </form>
      </div>
    </section>
  );
};

export default ForgotPassword;
