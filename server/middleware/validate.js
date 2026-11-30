// validationResult comes from express-validator. It gets the errors that our rules in validators/ found in req;
const { validationResult } = require('express-validator');

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const firstError = errors.array()[0];
    // A wrong id in the URL (params) gives 404. Any other wrong data gives 400;
    const status = firstError.location === 'params' ? 404 : 400;

    return res.status(status).json({ error: firstError.msg });
  }

  next();
};

module.exports = validate;
