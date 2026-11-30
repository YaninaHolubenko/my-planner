const express = require('express');
const cors = require('cors');
// Adds safe HTTP headers to every response to protect from common web attacks;
const helmet = require('helmet');
// Reads cookies from requests, so we can get the login token (JWT);
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth');
const todoRoutes = require('./routes/todos');
const userRoutes = require('./routes/users');
const { handleNotFound, handleError } = require('./middleware/errors');
const { PORT, CLIENT_ORIGIN, IS_PRODUCTION } = require('./config');

const app = express();

// Needed on Render for secure cookies and rate limit by IP;
if (IS_PRODUCTION) {
  app.set('trust proxy', 1);
}

app.use(helmet());
app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.use('/auth', authRoutes);
app.use('/todos', todoRoutes);
app.use('/users', userRoutes);

app.use(handleNotFound);
app.use(handleError);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;
