const request = require('supertest');

jest.mock('../db', () => require('./fakeDb'));

process.env.JWT_SECRET = 'test-secret';

const app = require('../server');

const EMAIL = 'kate@example.com';
const NEW_EMAIL = 'kate.new@example.com';
const PASSWORD = 'Secret123!';
const NEW_PASSWORD = 'NewSecret1!';

const logIn = (email, password) => request(app).post('/auth/login').send({ email, password });

describe('user profile', () => {
  const agent = request.agent(app);

  beforeAll(async () => {
    await agent.post('/auth/signup').send({ email: EMAIL, password: PASSWORD });
    await agent.post('/todos').send({ title: 'My task' });
  });

  it('needs the correct current password', async () => {
    const response = await agent.patch('/users/me').send({
      currentPassword: 'wrong-password',
      newPassword: NEW_PASSWORD,
      newPasswordConfirm: NEW_PASSWORD,
    });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Current password is wrong.');
  });

  it('needs the current password as text', async () => {
    const response = await agent.patch('/users/me').send({
      currentPassword: 12345678,
      newEmail: 'new-kate@example.com',
    });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Please enter your current password');
  });

  it('explains when the new passwords do not match', async () => {
    const response = await agent.patch('/users/me').send({
      currentPassword: PASSWORD,
      newPassword: NEW_PASSWORD,
      newPasswordConfirm: 'Other123!',
    });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('New passwords do not match');
  });

  it('changes the password', async () => {
    const response = await agent.patch('/users/me').send({
      currentPassword: PASSWORD,
      newPassword: NEW_PASSWORD,
      newPasswordConfirm: NEW_PASSWORD,
    });

    expect(response.status).toBe(200);
    expect((await logIn(EMAIL, NEW_PASSWORD)).status).toBe(200);
    expect((await logIn(EMAIL, PASSWORD)).status).toBe(401);
  });

  it('says when the new email is already your email', async () => {
    const response = await agent
      .patch('/users/me')
      .send({ currentPassword: NEW_PASSWORD, newEmail: EMAIL });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('This is already your email.');
  });

  it('does not take an email that another user has', async () => {
    await request(app).post('/auth/signup').send({ email: 'taken@example.com', password: PASSWORD });

    const response = await agent
      .patch('/users/me')
      .send({ currentPassword: NEW_PASSWORD, newEmail: 'taken@example.com' });

    expect(response.status).toBe(409);
    expect(response.body.error).toBe('An account with this email already exists.');
  });

  it('changes the email and keeps the tasks', async () => {
    const response = await agent
      .patch('/users/me')
      .send({ currentPassword: NEW_PASSWORD, newEmail: NEW_EMAIL });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ email: NEW_EMAIL });

    const userResponse = await agent.get('/auth/me');
    expect(userResponse.body).toEqual({ email: NEW_EMAIL });

    const todosResponse = await agent.get('/todos');
    expect(todosResponse.body).toHaveLength(1);
    expect(todosResponse.body[0].title).toBe('My task');
  });

  it('deletes the account', async () => {
    const response = await agent.delete('/users/me');

    expect(response.status).toBe(204);
    expect((await logIn(NEW_EMAIL, NEW_PASSWORD)).status).toBe(401);
  });

  it('does not accept the old session after the account is deleted', async () => {
    const signupResponse = await request(app)
      .post('/auth/signup')
      .send({ email: 'gone@example.com', password: PASSWORD });
    const oldCookie = signupResponse.headers['set-cookie'];

    await request(app).delete('/users/me').set('Cookie', oldCookie);

    const response = await request(app)
      .post('/todos')
      .set('Cookie', oldCookie)
      .send({ title: 'Task after delete' });

    expect(response.status).toBe(401);
    expect(response.body.error).toBe('Your session has expired. Please log in again.');
  });
});
