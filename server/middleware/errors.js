// Errors that were not handled in other files come here;
// PostgreSQL error code 23514: we get it when data does not pass our CHECK rules in the database;
const CHECK_VIOLATION = '23514';

const handleNotFound = (req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found.` });
};

const handleError = (error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request data is not valid JSON.' });
  }

  if (error.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request data is too large.' });
  }

  if (error.code === CHECK_VIOLATION) {
    return res.status(400).json({ error: 'A task is completed only when its progress is 100%.' });
  }

  const status = error.status || 500;

  if (status === 500) {
    console.error(error);
  }

  res.status(status).json({
    error: status === 500 ? 'Server error. Please try again later.' : error.message,
  });
};

module.exports = { handleNotFound, handleError };
