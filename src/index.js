process.loadEnvFile();
const express = require('express');
const passport = require('passport');
const morgan = require('morgan');
const sequelize = require('./config/db.config');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const { notFound, globalErrorHandler } = require('./middleware/errorHandler');
const logger = require('./config/logger'); // Import the logger
const { metricsMiddleware, register } = require('./middleware/metrics'); // Import metrics

const app = express();
const port = 3000;

// Middleware
app.use(morgan('dev', { stream: { write: (message) => logger.http(message.trim()) } })); // Use logger for HTTP requests
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Apply metrics middleware
app.use(metricsMiddleware);

// Passport Middleware
app.use(passport.initialize());
require('./middleware/passport')(passport);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/accounts', accountRoutes);

// Metrics endpoint for Prometheus
app.get('/metrics', async (req, res) => {
  res.setHeader('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.get('/', (req, res) => {
  res.send('Hello, Budgetly API with authentication!');
});

// Error Handling Middleware
app.use(notFound);
app.use(globalErrorHandler);

async function startServer() {
  try {
    await sequelize.authenticate(); // Use authenticate instead of sync for production
    logger.info('Database connection has been established successfully.');
    app.listen(port, () => {
      logger.info(`Server is running at http://localhost:${port}`);
    });
  } catch (error) {
    logger.error('Unable to connect to the database:', error);
  }
}

startServer();
