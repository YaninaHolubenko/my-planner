const request = require('supertest');

jest.mock('../db', () => require('./fakeDb'));

process.env.JWT_SECRET = 'test-secret';

const app = require('../server');

const EMAIL = 'anna@example.com';
const PASSWORD = 'Secret123!';

describe('auth', () => {
  it('signs up a new user and sets a cookie', async () => {
    const response = await request(app)
      .post('/auth/signup')
      .send({ email: EMAIL, password: PASSWORD });

    expect(response.status).toBe(201);
    expect(response.body).toEqual({ email: EMAIL });
    expect(response.headers['set-cookie']).toBeDefined();
  });

  it('does not sign up the same email twice', async () => {
    const response = await request(app)
      .post('/auth/signup')
      .send({ email: EMAIL, password: PASSWORD });

    expect(response.status).toBe(409);
  });

  it('does not sign up with a weak password and explains why', async () => {
    const response = await request(app)
      .post('/auth/signup')
      .send({ email: 'new@example.com', password: 'password' });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe(
      'Password must have a lowercase letter, an uppercase letter, a digit and one of !@#$%^&*_',
    );
  });

  it('does not sign up with a wrong email', async () => {
    const response = await request(app)
      .post('/auth/signup')
      .send({ email: 'not-an-email', password: PASSWORD });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Please enter a valid email');
  });

  it('does not sign up when the email is not text', async () => {
    const response = await request(app)
      .post('/auth/signup')
      .send({ email: ['new@example.com'], password: PASSWORD });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Please enter a valid email');
  });

  it('does not log in when the password is not text', async () => {
    const response = await request(app)
      .post('/auth/login')
      .send({ email: EMAIL, password: 12345678 });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Please enter your password');
  });

  it('checks the email format when logging in', async () => {
    const response = await request(app)
      .post('/auth/login')
      .send({ email: 'test', password: PASSWORD });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Please enter a valid email');
  });

  it('does not log in with a wrong password', async () => {
    const response = await request(app)
      .post('/auth/login')
      .send({ email: EMAIL, password: 'wrong-password' });

    expect(response.status).toBe(401);
    expect(response.body.error).toBe('Wrong email or password.');
  });

  it('logs in, returns the current user and logs out', async () => {
    const agent = request.agent(app);

    const loginResponse = await agent
      .post('/auth/login')
      .send({ email: EMAIL, password: PASSWORD });
    expect(loginResponse.status).toBe(200);

    const userResponse = await agent.get('/auth/me');
    expect(userResponse.body).toEqual({ email: EMAIL });

    const logoutResponse = await agent.post('/auth/logout');
    expect(logoutResponse.status).toBe(204);

    const afterLogoutResponse = await agent.get('/auth/me');
    expect(afterLogoutResponse.body).toEqual({ email: null });
  });
});
