const request = require('supertest');

jest.mock('../db', () => require('./fakeDb'));

process.env.JWT_SECRET = 'test-secret';

const app = require('../server');

describe('login limit', () => {
  it('allows 5 failed logins and blocks the 6th', async () => {
    const tryWrongPassword = () =>
      request(app).post('/auth/login').send({ email: 'anna@example.com', password: 'Wrong123!' });

    for (let attempt = 1; attempt <= 5; attempt += 1) {
      const response = await tryWrongPassword();
      expect(response.status).toBe(401);
    }

    const blockedResponse = await tryWrongPassword();

    expect(blockedResponse.status).toBe(429);
    expect(blockedResponse.body.error).toBe(
      'Too many failed login attempts. Please try again in 15 minutes.',
    );
  });
});
