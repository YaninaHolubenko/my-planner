const pool = require('../db');

const findTodosByUserId = async (userId) => {
  const result = await pool.query(
    'SELECT * FROM todos WHERE user_id = $1 ORDER BY created_at DESC',
    [userId],
  );
  return result.rows;
};
// Create a new task in the todos table and return it. todo is an object with the task data;
const insertTodo = async (userId, todo) => {
  const result = await pool.query(
    `INSERT INTO todos (user_id, title, progress, priority, completed, due_date)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [userId, todo.title, todo.progress, todo.priority, todo.completed, todo.due_date],
  );
  return result.rows[0];
};

const updateTodoById = async (id, userId, changes) => {
  // hasDueDate is true or false. It checks if the changes object has a due_date field (not undefined);
  const hasDueDate = changes.due_date !== undefined;

  const result = await pool.query(
    // COALESCE returns the first value that is not null, so if $1 is null, the old title stays; 
    // If $5 is true (a due date was sent), save $6 as the new date. If false, keep the old date;
    `UPDATE todos
     SET title = COALESCE($1, title),
         progress = COALESCE($2, progress),
         priority = COALESCE($3, priority),
         completed = COALESCE($4, completed),
         due_date = CASE WHEN $5 THEN $6::date ELSE due_date END 
     WHERE id = $7 AND user_id = $8
     RETURNING *`,
     // changes is an object with the fields the user wants to change. ?? null sends null if a field was not sent;
    [
      changes.title ?? null,
      changes.progress ?? null,
      changes.priority ?? null,
      changes.completed ?? null,
      hasDueDate,
      hasDueDate ? changes.due_date : null,
      id,
      userId,
    ],
  );
  return result.rows[0];
};

const deleteTodoById = async (id, userId) => {
  const result = await pool.query('DELETE FROM todos WHERE id = $1 AND user_id = $2', [id, userId]);
  return result.rowCount > 0;
};

module.exports = { findTodosByUserId, insertTodo, updateTodoById, deleteTodoById };
