// express-validator rules for the task data: title, progress, priority, completed, due date and task id;
const { body, param } = require('express-validator');

const MAX_TITLE_LENGTH = 120;
const MAX_ID = 2147483647;

const idRule = param('id').isInt({ min: 1, max: MAX_ID }).withMessage('Task not found.');

const titleRule = (field) =>
  field
    .isString()
    .withMessage('Please enter a title')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Please enter a title')
    // bail() stops checking this field if the check above failed;
    .bail()
    .isLength({ max: MAX_TITLE_LENGTH })
    .withMessage(`Title can be at most ${MAX_TITLE_LENGTH} characters`);

const progressRule = body('progress')
  .optional()
  // The value must not be an array;
  .not()
  .isArray()
  .withMessage('Progress must be a whole number from 0 to 100')
  // bail() stops checking this field if the check above failed;
  .bail()
  .isInt({ min: 0, max: 100 })
  .withMessage('Progress must be a whole number from 0 to 100')
  .toInt();

const priorityRule = body('priority')
  .optional()
  // The value must not be an array;
  .not()
  .isArray()
  .withMessage('Priority must be low, medium or high')
  // bail() stops checking this field if the check above failed;
  .bail()
  .isInt({ min: 1, max: 3 })
  .withMessage('Priority must be low, medium or high')
  .toInt();

const completedRule = body('completed')
  .optional()
  .isBoolean({ strict: true })
  .withMessage('Completed must be true or false');

const dueDateRule = body('due_date')
  .optional({ values: 'null' })
  .isString()
  .withMessage('Please choose a real date')
  // bail() stops checking this field if the check above failed;
  .bail()
  .isDate({ format: 'YYYY-MM-DD', strictMode: true, delimiters: ['-'] })
  .withMessage('Please choose a real date');

const createTodoRules = [
  titleRule(body('title')),
  progressRule,
  priorityRule,
  completedRule,
  dueDateRule,
];

const updateTodoRules = [
  idRule,
  titleRule(body('title').optional()),
  progressRule,
  priorityRule,
  completedRule,
  dueDateRule,
];

const deleteTodoRules = [idRule];

module.exports = { createTodoRules, updateTodoRules, deleteTodoRules };
