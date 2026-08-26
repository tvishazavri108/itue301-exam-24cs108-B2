import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Navigation bar with client-side links (no full page reload).
export default function Navbar() {
  const { token, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="brand">FitZone</Link>
      <div className="links">
        <Link to="/classes">Classes</Link>
        <Link to="/my-bookings">My Bookings</Link>
        <Link to="/admin">Admin</Link>
        {token ? (
          <button onClick={logout}>Logout</button>
        ) : (
          <Link to="/">Login</Link>
        )}
      </div>
    </nav>
  );
}
