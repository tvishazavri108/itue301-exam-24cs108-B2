// Seed script: inserts a few sample trainers so the UI has data to show.
// Run with: npm run seed
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Trainer = require('./src/models/Trainer');

dotenv.config();

const sampleTrainers = [
  { name: 'Aarav Shah', specialization: 'Yoga', available: true },
  { name: 'Meera Patel', specialization: 'Strength', available: true },
  { name: 'Rohan Mehta', specialization: 'Cardio', available: false },
  { name: 'Sara Nair', specialization: 'Pilates', available: true },
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    await Trainer.deleteMany({});
    await Trainer.insertMany(sampleTrainers);
    console.log('Sample trainers inserted');
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
