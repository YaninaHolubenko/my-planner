// express-validator rules for the profile data: new email, new password and current password;

const { body } = require('express-validator');
const { emailRule, newPasswordRule } = require('./auth');

const updateProfileRules = [
  body()
  // custom() is our own check: true if the user sent a new email or a new password;
    .custom((value, { req }) => Boolean(req.body.newEmail || req.body.newPassword))
    .withMessage('Please enter a new email or a new password'),

  emailRule(body('newEmail').optional({ values: 'falsy' })),

  newPasswordRule(body('newPassword').optional({ values: 'falsy' }), 'New password'),

  body('newPasswordConfirm')
  // OK if there is no new password, or if the confirm field matches the new password;
    .custom((value, { req }) => !req.body.newPassword || value === req.body.newPassword)
    .withMessage('New passwords do not match'),

  body('currentPassword')
    .isString()
    .withMessage('Please enter your current password')
    // bail() stops checking this field if the check above failed;
    .bail()
    .notEmpty()
    .withMessage('Please enter your current password'),
];

module.exports = { updateProfileRules };
