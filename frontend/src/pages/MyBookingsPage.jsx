import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

// MyBookingsPage (protected): fetches the logged-in member's bookings.
export default function MyBookingsPage() {
  const { token } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadBookings() {
      try {
        const res = await fetch('/api/v1/bookings/my', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) {
          setBookings(data.data);
        } else {
          setError(data.message || 'Failed to load bookings');
        }
      } catch (err) {
        setError('Network error');
      } finally {
        setLoading(false);
      }
    }
    loadBookings();
  }, [token]);

  return (
    <div className="container">
      <h1>My Bookings</h1>
      {loading && <p className="info">Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && bookings.length === 0 && <p>No bookings yet.</p>}
      {!loading && !error && (
        <ul className="bookings">
          {bookings.map((b) => (
            <li key={b._id}>
              <strong>{b.className}</strong> — {b.trainerId?.name} ({b.trainerId?.specialization})
              {' '}on {b.date} at {b.timeSlot} · Status: {b.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
