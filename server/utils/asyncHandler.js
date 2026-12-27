// Wraps async route handlers so rejected promises are forwarded to
// the global error middleware instead of crashing the process or
// requiring a try/catch in every controller.
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
