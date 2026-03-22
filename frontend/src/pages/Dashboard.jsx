import React from 'react';
import { server } from '../main';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import api from '../apiInterceptor';

const Dashboard = () => {
  const [content, setContent] = useState('');
  async function fetchAdminData() {
    try {
      const { data } = await api.get(`/api/v1/admin`, {
        withCredentials: true,
      });
      setContent(data.message);
    } catch (error) {
      toast.error(error.response.data.message);
    }
  }
  useEffect(() => {
    fetchAdminData();
  }, []);
  return <>{content && <div>{content}</div>}</>;
};

export default Dashboard;
