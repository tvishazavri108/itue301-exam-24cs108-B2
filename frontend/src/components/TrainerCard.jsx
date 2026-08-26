// Reusable presentational component.
// Receives trainer data via props and renders it.
// The availability label + CSS class change based on the `available` boolean.
const availabilityMap = { true: 'Available', false: 'Fully Booked' };

export default function TrainerCard({ name, specialization, available }) {
  return (
    <div className="trainer-card">
      <h3>{name}</h3>
      <p>Specialization: {specialization}</p>
      <p className={available ? 'badge available' : 'badge booked'}>
        {availabilityMap[available]}
      </p>
    </div>
  );
}
