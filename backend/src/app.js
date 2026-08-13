const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');

const routes = require('./routes');
const { notFound, errorHandler } = require('./middleware/error.middleware');
const { apiLimiter } = require('./middleware/rateLimiter.middleware');
const { CLIENT_URL, NODE_ENV, UPLOAD_DIR } = require('./config/env');

const app = express();

// Trust the first proxy hop (needed for correct rate-limiting / secure
// cookies when deployed behind a load balancer, e.g. on Render/Heroku).
app.set('trust proxy', 1);

// ---------- Security middleware ----------
app.use(helmet());
app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);
app.use(mongoSanitize()); // strips $ and . operators from user input
app.use(xss()); // strips malicious HTML/JS from user input

// ---------- Body parsing ----------
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));
app.use(cookieParser());

// ---------- Logging ----------
if (NODE_ENV !== 'test') {
  app.use(morgan(NODE_ENV === 'development' ? 'dev' : 'combined'));
}

// ---------- Rate limiting ----------
app.use('/api', apiLimiter);

// ---------- Static file serving for locally-uploaded images ----------
app.use('/uploads', express.static(path.join(process.cwd(), UPLOAD_DIR)));

// ---------- API routes ----------
app.use('/api', routes);

app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: 'News Platform API is running' });
});

// ---------- 404 + centralized error handling ----------
app.use(notFound);
app.use(errorHandler);

module.exports = app;
