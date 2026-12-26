const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

const filePath = path.join(__dirname, '../../data/expenses.json');
const fields = ['description', 'amount', 'category', 'date'];

function validateExpense(body, partial = false) {
  const errors = [];
  if (!body || typeof body !== 'object' || Array.isArray(body)) return ['Body must be a JSON object'];
  if (!partial || 'description' in body) {
    if (typeof body.description !== 'string' || !body.description.trim()) errors.push('Description must be a non-empty string');
  }
  if (!partial || 'amount' in body) {
    if (typeof body.amount !== 'number' || !Number.isFinite(body.amount) || body.amount <= 0) errors.push('Amount must be a positive number');
  }
  if (!partial || 'category' in body) {
    if (typeof body.category !== 'string' || !body.category.trim()) errors.push('Category must be a non-empty string');
  }
  if (!partial || 'date' in body) {
    if (typeof body.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(body.date) || Number.isNaN(Date.parse(body.date)) || new Date(body.date).toISOString().slice(0, 10) !== body.date) {
      errors.push('Date must be YYYY-MM-DD');
    }
  }
  return errors;
}

async function readAll() { return JSON.parse(await fs.readFile(filePath, 'utf8')); }
async function writeAll(expenses) { await fs.writeFile(filePath, `${JSON.stringify(expenses, null, 2)}\n`); }

exports.createRules = (body) => validateExpense(body);
exports.fullRules = (body) => validateExpense(body);
exports.partialRules = (body) => validateExpense(body, true);
exports.findAll = async (category) => {
  const expenses = await readAll();
  if (category === undefined) return expenses;
  return expenses.filter((expense) => expense.category.toLowerCase() === category.toLowerCase());
};
exports.findById = async (id) => (await readAll()).find((expense) => expense.id === id) || null;
exports.create = async (body) => {
  const expenses = await readAll();
  const now = new Date().toISOString();
  const expense = { id: randomUUID(), description: body.description, amount: body.amount, category: body.category, date: body.date, createdAt: now, updatedAt: now };
  expenses.push(expense);
  await writeAll(expenses);
  return expense;
};
exports.update = async (id, body) => {
  const expenses = await readAll();
  const expense = expenses.find((item) => item.id === id);
  if (!expense) return null;
  for (const field of fields) if (field in body) expense[field] = body[field];
  expense.updatedAt = new Date().toISOString();
  await writeAll(expenses);
  return expense;
};
exports.remove = async (id) => {
  const expenses = await readAll();
  const index = expenses.findIndex((expense) => expense.id === id);
  if (index < 0) return false;
  expenses.splice(index, 1);
  await writeAll(expenses);
  return true;
};
