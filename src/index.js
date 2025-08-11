process.loadEnvFile();
const express = require('express');
const passport = require('passport');
const morgan = require('morgan');
const sequelize = require('./config/db.config');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes'); // New import
const { notFound, globalErrorHandler } = require('./middleware/errorHandler');

const app = express();
const port = 3000;

// Middleware
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Passport Middleware
app.use(passport.initialize());
require('./middleware/passport')(passport);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes); // New route

app.get('/', (req, res) => {
  res.send('Hello, Budgetly API with authentication!');
});

// Error Handling Middleware
app.use(notFound);
app.use(globalErrorHandler);

async function startServer() {
  try {
    console.log('Database connection has been established successfully.');
    app.listen(port, () => {
      console.log(`Server is running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
}

startServer();
