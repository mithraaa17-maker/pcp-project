import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosConfig';

const CreateRequest = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/requests', { title, description });
      alert('Request created successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Error:', error.response?.data || error.message);
      alert('Failed to create request: ' + (error.response?.data?.message || 'Unknown error'));
    }
  };

  return (
    <div className="page-card">
      <div className="page-header">
        <h2>Create Request</h2>
      </div>
      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <label>Description</label>
        <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
        <div className="form-actions">
          <button type="submit">Submit</button>
          <button type="button" className="secondary" onClick={() => navigate('/dashboard')}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default CreateRequest;