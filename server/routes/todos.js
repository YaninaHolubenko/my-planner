const express = require('express');
const { requireAuth } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { getTodos, createTodo, updateTodo, deleteTodo } = require('../controllers/todosController');
const { createTodoRules, updateTodoRules, deleteTodoRules } = require('../validators/todos');

const router = express.Router();

router.use(requireAuth);

router.get('/', getTodos);
router.post('/', createTodoRules, validate, createTodo);
router.patch('/:id', updateTodoRules, validate, updateTodo);
router.delete('/:id', deleteTodoRules, validate, deleteTodo);

module.exports = router;
