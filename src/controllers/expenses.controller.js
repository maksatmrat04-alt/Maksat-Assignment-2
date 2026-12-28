const model = require('../models/expenses.model');

exports.list = async (req, res) => {
  const expenses = await model.findAll(req.query.category);
  res.json({ count: expenses.length, data: expenses });
};

exports.getById = async (req, res) => {
  const expense = await model.findById(req.params.id);
  if (!expense) return res.status(404).json({ error: { status: 404, message: 'Not found' } });
  res.json({ data: expense });
};

exports.create = async (req, res) => {
  const expense = await model.create(req.body);
  res.location(`/api/expenses/${expense.id}`).status(201).json({ data: expense });
};

exports.update = async (req, res) => {
  const expense = await model.update(req.params.id, req.body);
  if (!expense) return res.status(404).json({ error: { status: 404, message: 'Not found' } });
  res.json({ data: expense });
};

exports.remove = async (req, res) => {
  const removed = await model.remove(req.params.id);
  if (!removed) return res.status(404).json({ error: { status: 404, message: 'Not found' } });
  res.status(204).end();
};
