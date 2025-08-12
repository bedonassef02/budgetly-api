process.loadEnvFile();
const express = require('express');
const passport = require('passport');
const morgan = require('morgan');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const accountRoutes = require('./routes/account.routes');
const { notFound, globalErrorHandler } = require('./middleware/errorHandler');
const logger = require('./config/logger');
const { metricsMiddleware, register } = require('./middleware/metrics');

const app = express();

// Middleware
app.use(morgan('dev', { stream: { write: (message) => logger.http(message.trim()) } }));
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

module.exports = app;
