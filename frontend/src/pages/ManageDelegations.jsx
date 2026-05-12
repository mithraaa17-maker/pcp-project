import { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosConfig';

const ManageDelegations = () => {
  const [delegations, setDelegations] = useState([]);
  const [delegateId, setDelegateId] = useState('');
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    fetchDelegations();
  }, []);

  const fetchDelegations = async () => {
    try {
      const res = await axiosInstance.get('/delegations');
      setDelegations(res.data);
    } catch (error) {
      alert('Failed to fetch delegations');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/delegations', { delegateId, isActive });
      fetchDelegations();
      setDelegateId('');
    } catch (error) {
      alert('Failed to create delegation');
    }
  };

  const toggleActive = async (id, currentActive) => {
    try {
      await axiosInstance.put(`/delegations/${id}`, { isActive: !currentActive });
      fetchDelegations();
    } catch (error) {
      alert('Failed to update delegation');
    }
  };

  return (
    <div className="page-card">
      <div className="page-header">
        <h2>Manage Delegations</h2>
      </div>
      <form onSubmit={handleSubmit}>
        <label>Delegate User ID</label>
        <input type="text" placeholder="Delegate User ID" value={delegateId} onChange={(e) => setDelegateId(e.target.value)} required />
        <label>
          <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
          Active
        </label>
        <div className="form-actions">
          <button type="submit">Delegate</button>
          <button type="button" className="secondary" onClick={() => navigate('/dashboard')}>Back</button>
        </div>
      </form>
      <div className="list-card">
        <ul>
          {delegations.map((d) => (
            <li key={d._id}>
              <h3>{d.delegate.username}</h3>
              <p>Active: {d.isActive ? 'Yes' : 'No'}</p>
              <button className="secondary" onClick={() => toggleActive(d._id, d.isActive)}>Toggle Active</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ManageDelegations;