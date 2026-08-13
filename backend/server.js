require('dotenv').config();

const app = require('./src/app');
const connectDB = require('./src/config/db');
const { PORT, NODE_ENV } = require('./src/config/env');

const startServer = async () => {
  await connectDB();

  const server = app.listen(PORT, () => {
    console.log(`[server] Running in ${NODE_ENV} mode on port ${PORT}`);
  });

  // Fail loudly instead of leaving the process in a broken state.
  process.on('unhandledRejection', (err) => {
    console.error('[server] Unhandled promise rejection:', err);
    server.close(() => process.exit(1));
  });

  process.on('SIGTERM', () => {
    console.log('[server] SIGTERM received, shutting down gracefully');
    server.close(() => process.exit(0));
  });
};

startServer();
