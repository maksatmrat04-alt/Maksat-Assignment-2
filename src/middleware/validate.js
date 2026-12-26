module.exports = (rules) => (req, res, next) => {
  const details = [];
  details.push(...rules(req.body));
  if (details.length) return res.status(400).json({ error: { status: 400, message: 'Validation failed', details } });
  next();
};
