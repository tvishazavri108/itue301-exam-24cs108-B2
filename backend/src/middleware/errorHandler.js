// errorHandler: the final middleware (4 args => Express treats it as error handler).
// It turns thrown errors into structured JSON. Mongoose validation errors
// become 400 with a list of plain messages; duplicate keys 400; else 500.
module.exports = function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ success: false, message: 'Validation failed', errors: messages });
  }

  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: 'Duplicate value not allowed',
      field: Object.keys(err.keyValue),
    });
  }

  res.status(500).json({ success: false, message: 'Internal server error' });
};
