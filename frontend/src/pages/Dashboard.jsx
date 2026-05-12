import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosConfig';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    const fetchUser = async () => {
      try {
        const res = await axiosInstance.get('/auth/me');
        setUser(res.data);
      } catch (error) {
        navigate('/login');
      }
    };
    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="page-card">
      <div className="page-header">
        <div>
          <h2>Dashboard</h2>
          <p>Welcome, {user.username} ({user.role})</p>
        </div>
        <button className="secondary" onClick={handleLogout}>Logout</button>
      </div>
      <div className="form-actions">
        {user.role === 'REQUESTER' && (
          <button onClick={() => navigate('/create-request')}>Create Request</button>
        )}
        {user.role === 'MANAGER' && (
          <>
            <button onClick={() => navigate('/approve-requests')}>Approve Requests</button>
            <button onClick={() => navigate('/manage-delegations')}>Manage Delegations</button>
          </>
        )}
        {user.role === 'DELEGATE' && (
          <button onClick={() => navigate('/approve-requests')}>Approve Requests</button>
        )}
      </div>
    </div>
  );
};

export default Dashboard;