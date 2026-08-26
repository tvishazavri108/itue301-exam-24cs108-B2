const express = require('express');
const Member = require('../models/Member');

const router = express.Router();

// POST /api/v1/auth/login
// Authenticate a member by email. If the member does not exist yet, create one.
// Returns a base64-encoded JSON token (demo token) containing id/email/role.
router.post('/login', async (req, res, next) => {
  try {
    const { email, name } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: 'Email is required' });
    }

    let member = await Member.findOne({ email });
    if (!member) {
      member = await Member.create({ name: name || 'Guest', email });
    }

    const token = Buffer.from(
      JSON.stringify({ id: member._id, email: member.email, role: 'member' })
    ).toString('base64');

    res.status(200).json({
      success: true,
      token,
      member: { id: member._id, name: member.name, email: member.email, role: 'member' },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
