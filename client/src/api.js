const API_URL = process.env.REACT_APP_SERVERURL || 'http://localhost:8000';

export const SERVER_ERROR_MESSAGE = 'Cannot connect to the server. Please check your connection and try again.';

export const SESSION_EXPIRED_MESSAGE = 'Your session has expired. Please log in again.';

const sendServerStatus = (isServerAvailable) => {
  /* Our own browser event: tells the app if the server answers (true) or not (false).
 ConnectionNotice.js listens for "server-status" and shows or hides the notice at the top; */
  window.dispatchEvent(new CustomEvent('server-status', { detail: isServerAvailable }));
};

const sendRequest = async (path, method = 'GET', body) => {
  let response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    sendServerStatus(false);
    throw new Error(SERVER_ERROR_MESSAGE);
  }

  sendServerStatus(true);

  if (response.status === 204) {
    return null;
  }

  let data = {};

  try {
    data = await response.json();
  } catch (error) {
    // The answer is not JSON, so data stays an empty object;
  }

  if (response.status === 401 && !path.startsWith('/auth')) {
    window.dispatchEvent(new Event('session-expired'));
  }

  if (!response.ok) {
    const requestError = new Error(data.error || 'Something went wrong. Please try again.');
    requestError.status = response.status;
    throw requestError;
  }

  return data;
};

export const getCurrentUser = () => sendRequest('/auth/me');

export const signUp = (email, password) => sendRequest('/auth/signup', 'POST', { email, password });

export const logIn = (email, password) => sendRequest('/auth/login', 'POST', { email, password });

export const logOut = () => sendRequest('/auth/logout', 'POST');

export const getTodos = () => sendRequest('/todos');

export const createTodo = (todo) => sendRequest('/todos', 'POST', todo);

export const updateTodo = (id, changes) => sendRequest(`/todos/${id}`, 'PATCH', changes);

export const deleteTodo = (id) => sendRequest(`/todos/${id}`, 'DELETE');

export const updateProfile = (changes) => sendRequest('/users/me', 'PATCH', changes);

export const deleteAccount = () => sendRequest('/users/me', 'DELETE');
