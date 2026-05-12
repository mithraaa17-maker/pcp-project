import { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosConfig';

const ApproveRequests = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await axiosInstance.get('/requests');
      setRequests(res.data);
    } catch (error) {
      alert('Failed to fetch requests');
    }
  };

  const handleApprove = async (id) => {
    try {
      await axiosInstance.put(`/requests/${id}`, { status: 'approved' });
      fetchRequests();
    } catch (error) {
      alert('Failed to approve request');
    }
  };

  const handleReject = async (id) => {
    try {
      await axiosInstance.put(`/requests/${id}`, { status: 'rejected' });
      fetchRequests();
    } catch (error) {
      alert('Failed to reject request');
    }
  };

  return (
    <div className="page-card">
      <div className="page-header">
        <h2>Approve Requests</h2>
      </div>
      <div className="list-card">
        <ul>
          {requests.map((r) => (
            <li key={r._id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.description}</p>
                  <p>Requester: <strong>{r.requester.username}</strong></p>
                </div>
                <span className={`status-badge ${r.status}`} >{r.status}</span>
              </div>
              {r.status === 'pending' && (
                <div className="form-actions">
                  <button className="success" onClick={() => handleApprove(r._id)}>Approve</button>
                  <button className="danger" onClick={() => handleReject(r._id)}>Reject</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ApproveRequests;