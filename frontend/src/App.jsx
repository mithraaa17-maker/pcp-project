import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateRequest from './pages/CreateRequest';
import ManageDelegations from './pages/ManageDelegations';
import ApproveRequests from './pages/ApproveRequests';

function App() {
  return (
    <Router>
      <div className="app-shell">
        <header className="topbar">
          <div className="brand">
            <span className="brand-mark">A</span>
            <div>
              <h1>ApprovalFlow</h1>
              <p>Delegation-based request approval system</p>
            </div>
          </div>
          <nav className="topnav">
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/dashboard">Dashboard</Link>
          </nav>
        </header>

        <section className="hero">
          <div>
            <p className="eyebrow">Final year project</p>
            <h2>Approval Management System with Delegation</h2>
            <p>Submit requests, manage approval flow, and delegate authority securely with JWT-based access control.</p>
            <div className="hero-actions">
              <Link className="button" to="/login">Launch App</Link>
              <Link className="button secondary" to="/register">Create Account</Link>
            </div>
          </div>
        </section>

        <main className="container">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create-request" element={<CreateRequest />} />
            <Route path="/manage-delegations" element={<ManageDelegations />} />
            <Route path="/approve-requests" element={<ApproveRequests />} />
            <Route path="/" element={<Login />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;