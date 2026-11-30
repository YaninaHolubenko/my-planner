const {
  findTodosByUserId,
  insertTodo,
  updateTodoById,
  deleteTodoById,
} = require('../queries/todos');

const getTodos = async (req, res, next) => {
  try {
    const todos = await findTodosByUserId(req.userId);
    res.json(todos);
  } catch (error) {
    next(error);
  }
};

const createTodo = async (req, res, next) => {
  try {
    const { title, progress = 0, priority = 2, completed = false, due_date = null } = req.body;

    const todo = await insertTodo(req.userId, {
      title,
      progress,
      priority,
      completed,
      due_date,
    });

    res.status(201).json(todo);
  } catch (error) {
    next(error);
  }
};

const updateTodo = async (req, res, next) => {
  try {
    const todo = await updateTodoById(req.params.id, req.userId, req.body);

    if (!todo) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    res.json(todo);
  } catch (error) {
    next(error);
  }
};

const deleteTodo = async (req, res, next) => {
  try {
    const isDeleted = await deleteTodoById(req.params.id, req.userId);

    if (!isDeleted) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = { getTodos, createTodo, updateTodo, deleteTodo };
