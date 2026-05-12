import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosConfig';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('REQUESTER');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/auth/register', { username, email, password, role });
      navigate('/login');
    } catch (error) {
      alert('Registration failed');
    }
  };

  return (
    <div className="page-card">
      <div className="page-header">
        <h2>Register</h2>
      </div>
      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
        <label>Email</label>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label>Password</label>
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <label>Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="REQUESTER">Requester</option>
          <option value="MANAGER">Manager</option>
          <option value="DELEGATE">Delegate</option>
        </select>
        <div className="form-actions">
          <button type="submit">Register</button>
          <button type="button" className="secondary" onClick={() => window.location.href = '/login'}>Login</button>
        </div>
      </form>
    </div>
  );
};

export default Register;