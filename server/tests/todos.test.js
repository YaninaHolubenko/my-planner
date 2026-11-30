const request = require('supertest');

jest.mock('../db', () => require('./fakeDb'));

process.env.JWT_SECRET = 'test-secret';

const app = require('../server');

const PASSWORD = 'Secret123!';

const signUp = async (email) => {
  const agent = request.agent(app);
  await agent.post('/auth/signup').send({ email, password: PASSWORD });
  return agent;
};

describe('todos', () => {
  let agent;
  let taskId;

  beforeAll(async () => {
    agent = await signUp('owner@example.com');
  });

  it('does not show tasks to a guest', async () => {
    const response = await request(app).get('/todos');

    expect(response.status).toBe(401);
  });

  it('creates a task with default values', async () => {
    const response = await agent.post('/todos').send({ title: '  Buy milk  ' });

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({
      title: 'Buy milk',
      progress: 0,
      priority: 2,
      completed: false,
      due_date: null,
    });
    expect(response.body.user_id).toBeDefined();

    taskId = response.body.id;
  });

  it('does not create a task without a title', async () => {
    const response = await agent.post('/todos').send({ title: '   ' });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Please enter a title');
  });

  it('returns the tasks of the user', async () => {
    const response = await agent.get('/todos');

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].id).toBe(taskId);
  });

  it('updates only the fields that were sent', async () => {
    const response = await agent.patch(`/todos/${taskId}`).send({ progress: 100, completed: true });

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ title: 'Buy milk', progress: 100, completed: true });
  });

  it('does not mark a task completed below 100%', async () => {
    const response = await agent.patch(`/todos/${taskId}`).send({ progress: 50 });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('A task is completed only when its progress is 100%.');
  });

  it('does not accept a wrong progress value', async () => {
    const response = await agent.patch(`/todos/${taskId}`).send({ progress: 150 });

    expect(response.status).toBe(400);
  });

  it('does not accept a list instead of a number', async () => {
    const progressResponse = await agent.patch(`/todos/${taskId}`).send({ progress: [50] });
    const priorityResponse = await agent.post('/todos').send({ title: 'Task', priority: [1] });

    expect(progressResponse.status).toBe(400);
    expect(priorityResponse.status).toBe(400);
  });

  it('does not let another user change or delete the task', async () => {
    const otherAgent = await signUp('other@example.com');

    const changeResponse = await otherAgent.patch(`/todos/${taskId}`).send({ title: 'Hacked' });
    expect(changeResponse.status).toBe(404);

    const deleteResponse = await otherAgent.delete(`/todos/${taskId}`);
    expect(deleteResponse.status).toBe(404);
  });

  it('saves a due date and keeps it when other fields change', async () => {
    const setResponse = await agent.patch(`/todos/${taskId}`).send({ due_date: '2026-12-31' });
    expect(setResponse.body.due_date).toBe('2026-12-31');

    const otherResponse = await agent
      .patch(`/todos/${taskId}`)
      .send({ progress: 70, completed: false });
    expect(otherResponse.body.due_date).toBe('2026-12-31');
  });

  it('removes the due date when it is set to null', async () => {
    const response = await agent.patch(`/todos/${taskId}`).send({ due_date: null });

    expect(response.status).toBe(200);
    expect(response.body.due_date).toBeNull();
  });

  it('does not accept a date that does not exist', async () => {
    const response = await agent.post('/todos').send({ title: 'Party', due_date: '2026-02-31' });

    expect(response.status).toBe(400);
  });

  it('answers with a clear message for a wrong task id', async () => {
    const response = await agent.delete('/todos/not-a-real-id');

    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Task not found.');
  });

  it('deletes a task', async () => {
    const deleteResponse = await agent.delete(`/todos/${taskId}`);
    expect(deleteResponse.status).toBe(204);

    const listResponse = await agent.get('/todos');
    expect(listResponse.body).toHaveLength(0);
  });
});
