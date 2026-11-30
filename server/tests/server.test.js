const request = require('supertest');

jest.mock('../db', () => require('./fakeDb'));

const app = require('../server');

describe('server', () => {
  it('returns ok', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ ok: true });
  });

  it('returns 404 for an unknown page', async () => {
    const response = await request(app).get('/unknown-page');

    expect(response.status).toBe(404);
  });

  it('explains when the request data is not valid JSON', async () => {
    const response = await request(app)
      .post('/auth/login')
      .set('Content-Type', 'application/json')
      .send('{ not json');

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Request data is not valid JSON.');
  });

  it('explains when the request data is too large', async () => {
    const response = await request(app)
      .post('/auth/login')
      .send({ email: 'anna@example.com', password: 'a'.repeat(20000) });

    expect(response.status).toBe(413);
    expect(response.body.error).toBe('Request data is too large.');
  });
});
