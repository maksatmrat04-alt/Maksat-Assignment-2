const express = require('express');
const crypto = require('node:crypto');
const { createLogger } = require('./middleware/logger');
const { notFound } = require('./middleware/notFound');
const { errorHandler } = require('./middleware/errorHandler');
const expenseRoutes = require('./routes/expenses.routes');

const app = express();

app.use((req, res, next) => {
  req.id = crypto.randomUUID();
  res.set('X-Request-Id', req.id);
  next();
});
app.use(createLogger());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ name: 'Assignment 2 Expenses API', version: '1.0.0', endpoints: ['/api/expenses'] });
});
app.use('/api/expenses', expenseRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
