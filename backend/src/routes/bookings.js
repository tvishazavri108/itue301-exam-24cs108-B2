const express = require('express');
const authGuard = require('../middleware/authGuard');
const ClassBooking = require('../models/ClassBooking');

const router = express.Router();

// Every booking route below requires a valid Bearer token
router.use(authGuard);

// POST /api/v1/bookings  -> create a booking (201)
router.post('/', async (req, res, next) => {
  try {
    const { trainerId, className, date, timeSlot } = req.body;

    const booking = await ClassBooking.create({
      memberId: req.member.id,
      trainerId,
      className,
      date,
      timeSlot,
    });

    res.status(201).json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/bookings/my -> current member's bookings with populated refs
router.get('/my', async (req, res, next) => {
  try {
    const bookings = await ClassBooking.find({ memberId: req.member.id })
      .populate('memberId', 'name email')
      .populate('trainerId', 'name specialization');

    res.status(200).json({ success: true, data: bookings });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/v1/bookings/:id/status -> update a booking's status
router.patch('/:id/status', async (req, res, next) => {
  try {
    const { status } = req.body;

    const booking = await ClassBooking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    res.status(200).json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
