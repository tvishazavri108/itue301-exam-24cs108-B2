// requestLogger: logs [METHOD] [PATH] [STATUS] [RESPONSE-TIME ms] for every request.
// We register a "finish" listener on the response so the status code and
// response time are captured AFTER Express has actually sent the response.
module.exports = function requestLogger(req, res, next) {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${req.method}] [${req.originalUrl}] [${res.statusCode}] [${duration} ms]`);
  });

  next();
};
