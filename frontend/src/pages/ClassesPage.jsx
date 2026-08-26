import { useState, useEffect } from 'react';
import TrainerCard from '../components/TrainerCard';
import { useAuth } from '../context/AuthContext';

// ClassesPage (protected):
//  - fetches trainers from the API on mount (useEffect)
//  - keeps trainers / loading / error state
//  - booking form driven by useState
//  - client-side search filters the already-fetched array
export default function ClassesPage() {
  const { token } = useAuth();

  // API data states
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Search state (no extra API call)
  const [search, setSearch] = useState('');

  // Booking form states (at least two used meaningfully)
  const [selectedTrainer, setSelectedTrainer] = useState('');
  const [className, setClassName] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [bookingMsg, setBookingMsg] = useState('');

  useEffect(() => {
    async function loadTrainers() {
      try {
        const res = await fetch('/api/v1/trainers');
        const data = await res.json();
        if (res.ok) {
          setTrainers(data.data);
        } else {
          setError(data.message || 'Failed to load trainers');
        }
      } catch (err) {
        setError('Network error');
      } finally {
        setLoading(false);
      }
    }
    loadTrainers();
  }, []);

  // Derive filtered list at render time (no new request)
  const filteredTrainers = trainers.filter((t) =>
    t.specialization.toLowerCase().includes(search.toLowerCase())
  );

  async function handleBooking(e) {
    e.preventDefault();
    setBookingMsg('');
    try {
      const res = await fetch('/api/v1/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ trainerId: selectedTrainer, className, date, timeSlot }),
      });
      const data = await res.json();
      if (res.ok) {
        setBookingMsg('Booking created successfully!');
        setClassName('');
        setDate('');
        setTimeSlot('');
        setSelectedTrainer('');
      } else {
        setBookingMsg(data.message || 'Booking failed');
      }
    } catch (err) {
      setBookingMsg('Network error');
    }
  }

  const selectedTrainerName = trainers.find((t) => t._id === selectedTrainer)?.name;

  return (
    <div className="container">
      <h1>Classes</h1>

      <form onSubmit={handleBooking} className="form">
        <select
          value={selectedTrainer}
          onChange={(e) => setSelectedTrainer(e.target.value)}
        >
          <option value="">Select Trainer</option>
          {trainers.map((t) => (
            <option key={t._id} value={t._id}>{t.name}</option>
          ))}
        </select>
        <input
          placeholder="Class Name"
          value={className}
          onChange={(e) => setClassName(e.target.value)}
        />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <input
          placeholder="Time Slot (e.g. 10:00 AM)"
          value={timeSlot}
          onChange={(e) => setTimeSlot(e.target.value)}
        />
        <button type="submit">Book</button>
      </form>

      {/* Show selected state value on the page as it changes */}
      {selectedTrainer && <p className="info">Selected trainer: {selectedTrainerName}</p>}
      {bookingMsg && <p className="info">{bookingMsg}</p>}

      <input
        className="search"
        placeholder="Search by specialization..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p className="info">Loading trainers...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="grid">
          {filteredTrainers.map((t) => (
            <TrainerCard
              key={t._id}
              name={t.name}
              specialization={t.specialization}
              available={t.available}
            />
          ))}
        </div>
      )}
    </div>
  );
}
