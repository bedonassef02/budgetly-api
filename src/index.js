process.loadEnvFile();
const express = require('express');
const sequelize = require('./config/db.config');

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello, Budgetly API!');
});

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');
    app.listen(port, () => {
      console.log(`Server is running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
}

startServer();