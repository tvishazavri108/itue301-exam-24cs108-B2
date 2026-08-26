// authGuard: protects routes that require a logged-in member.
// It reads the Bearer token from the Authorization header, decodes it,
// attaches the member object to req.member, and calls next().
// If the token is missing or invalid it responds with 401.
module.exports = function authGuard(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ success: false, message: 'Missing authentication token' });
  }

  try {
    // The token is a base64-encoded JSON string issued at login (demo token).
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString('utf8'));
    req.member = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid authentication token' });
  }
};
