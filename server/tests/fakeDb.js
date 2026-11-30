// Fake tables, like the users and todos tables in our database;
const users = {};
const todos = {};
// The last id we gave out. Each new user or task gets the next number, like SERIAL in the database;
let lastUserId = 0;
let lastTodoId = 0;

/* Makes an error like the real PostgreSQL error: a message and a code (error.code).
Used below in two places: INSERT INTO users throws 23505 if the email already exists,
and checkTodo throws 23514 if completed and 100% do not match.
So in tests the server gets the same errors as from the real database and must handle them; */
const createDatabaseError = (code) => {
  const error = new Error(`Database error ${code}`);
  error.code = code;
  return error;
};
/* A database answer without data rows, like pg returns.
rowCount 0: nothing found (SELECT with no match). rowCount 1: one row was changed or deleted
without RETURNING (UPDATE users, DELETE). deleteTodoById checks rowCount to know if a task was deleted; */
const emptyResult = (rowCount = 0) => ({ rows: [], rowCount });

/* Finds a user by email, like SELECT * FROM users WHERE email = $1.
Object.values(users) makes an array of all users, find() returns the first match or undefined.
Used below in INSERT INTO users (is the email taken?) and in SELECT ... WHERE email; */
const findUserByEmail = (email) => Object.values(users).find((user) => user.email === email);

const checkTodo = (todo) => {
  if (todo.completed !== (todo.progress === 100)) {
    throw createDatabaseError('23514');
  }
};

const query = async (sql, params = []) => {
  const text = sql.replace(/\s+/g, ' ').trim();

  // Fake for insertUser: take email and hashedPassword from params ($1 and $2 in the SQL);
  if (text.startsWith('INSERT INTO users')) {
    const [email, hashedPassword] = params;

    if (findUserByEmail(email)) {
      throw createDatabaseError('23505');
    }
    // Current time as ISO text, for example "2026-11-30T16:16:05.123Z", like DEFAULT NOW() in the database;
    const user = {
      id: (lastUserId += 1),
      email,
      hashed_password: hashedPassword,
      created_at: new Date().toISOString(),
    };
    users[user.id] = user;
    return { rows: [user], rowCount: 1 };
  }

  if (text.startsWith('SELECT * FROM users WHERE id')) {
    const [id] = params;
    const user = users[id];
    return user ? { rows: [user], rowCount: 1 } : emptyResult();
  }

  if (text.startsWith('SELECT * FROM users WHERE email')) {
    const [email] = params;
    const user = findUserByEmail(email);
    return user ? { rows: [user], rowCount: 1 } : emptyResult();
  }

  if (text.startsWith('UPDATE users SET email')) {
    const [email, hashedPassword, id] = params;
    const user = users[id];
    user.email = email;
    user.hashed_password = hashedPassword;
    return emptyResult(1);
  }

  if (text.startsWith('DELETE FROM users')) {
    const [id] = params;
    const isDeleted = Boolean(users[id]);
    delete users[id];
    Object.values(todos)
      .filter((todo) => todo.user_id === id)
      .forEach((todo) => {
        delete todos[todo.id];
      });
    return emptyResult(isDeleted ? 1 : 0);
  }

  if (text.startsWith('SELECT * FROM todos')) {
    const [userId] = params;
    const userTodos = Object.values(todos)
      .filter((todo) => todo.user_id === userId)
      .sort((first, second) => second.created_at.localeCompare(first.created_at));
    return { rows: userTodos, rowCount: userTodos.length };
  }

  if (text.startsWith('INSERT INTO todos')) {
    const [userId, title, progress, priority, completed, dueDate] = params;
    const todo = {
      id: (lastTodoId += 1),
      user_id: userId,
      title,
      progress,
      priority,
      completed,
      due_date: dueDate,
      created_at: new Date().toISOString(),
    };
    checkTodo(todo);
    todos[todo.id] = todo;
    return { rows: [todo], rowCount: 1 };
  }

  if (text.startsWith('UPDATE todos SET title')) {
    const [title, progress, priority, completed, hasDueDate, dueDate, id, userId] = params;
    const todo = todos[id];

    if (!todo || todo.user_id !== userId) {
      return emptyResult();
    }

    const updatedTodo = {
      ...todo,
      title: title ?? todo.title,
      progress: progress ?? todo.progress,
      priority: priority ?? todo.priority,
      completed: completed ?? todo.completed,
      due_date: hasDueDate ? dueDate : todo.due_date,
    };
    checkTodo(updatedTodo);
    todos[todo.id] = updatedTodo;
    return { rows: [updatedTodo], rowCount: 1 };
  }

  if (text.startsWith('DELETE FROM todos WHERE id')) {
    const [id, userId] = params;
    const todo = todos[id];

    if (!todo || todo.user_id !== userId) {
      return emptyResult();
    }

    delete todos[todo.id];
    return emptyResult(1);
  }

  throw new Error(`Fake database does not support this query: ${text}`);
};

module.exports = { query };
