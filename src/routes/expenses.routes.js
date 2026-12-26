const express = require('express');
const controller = require('../controllers/expenses.controller');
const validate = require('../middleware/validate');
const model = require('../models/expenses.model');

const router = express.Router();

router.get('/', controller.list);
router.route('/')
  .post(validate(model.createRules), controller.create)
  .all((req, res) => res.set('Allow', 'GET, POST').status(405).json({ error: { status: 405, message: 'Method not allowed' } }));
router.route('/:id')
  .get(controller.getById)
  .put(validate(model.fullRules), controller.update)
  .patch(validate(model.partialRules), controller.update)
  .delete(controller.remove)
  .all((req, res) => res.set('Allow', 'GET, PUT, PATCH, DELETE').status(405).json({ error: { status: 405, message: 'Method not allowed' } }));

module.exports = router;
