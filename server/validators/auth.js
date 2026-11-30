// express-validator rules for the signup and login data sent to the server;
const { body } = require('express-validator');

const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*_])[A-Za-z\d!@#$%^&*_]+$/;

const emailRule = (field) =>
  field
    .isString()
    .withMessage('Please enter a valid email')
    // bail() stops checking this field if the check above failed;
    .bail()
    .trim()
    .isEmail()
    .withMessage('Please enter a valid email')
    .toLowerCase();

const newPasswordRule = (field, fieldName) =>
  field
    .isString()
    .withMessage(`Please enter a ${fieldName.toLowerCase()}`)
    // bail() stops checking this field if the check above failed;
    .bail()
    .isLength({ min: 8, max: 100 })
    .withMessage(`${fieldName} must be between 8 and 100 characters`)
    .matches(PASSWORD_PATTERN)
    .withMessage(
      `${fieldName} must have a lowercase letter, an uppercase letter, a digit and one of !@#$%^&*_`,
    );

const signupRules = [emailRule(body('email')), newPasswordRule(body('password'), 'Password')];

const loginRules = [
  emailRule(body('email')),
  body('password')
    .isString()
    .withMessage('Please enter your password')
    // bail() stops checking this field if the check above failed;
    .bail()
    .notEmpty()
    .withMessage('Please enter your password'),
];

module.exports = { emailRule, newPasswordRule, signupRules, loginRules };
