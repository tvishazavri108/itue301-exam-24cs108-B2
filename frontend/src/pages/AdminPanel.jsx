import { useState, useEffect } from 'react';

// AdminPanel: lazy-loaded route. Shows trainer roster summary.
export default function AdminPanel() {
  const [trainers, setTrainers] = useState([]);

  useEffect(() => {
    fetch('/api/v1/trainers')
      .then((r) => r.json())
      .then((d) => setTrainers(d.data || []));
  }, []);

  return (
    <div className="container">
      <h1>Admin Panel</h1>
      <p>Total trainers: {trainers.length}</p>
      <ul className="bookings">
        {trainers.map((t) => (
          <li key={t._id}>
            {t.name} — {t.specialization} — {t.available ? 'Available' : 'Fully Booked'}
          </li>
        ))}
      </ul>
    </div>
  );
}
