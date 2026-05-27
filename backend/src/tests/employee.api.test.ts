import request from 'supertest';
import app from '../app';
import prisma from '../lib/prisma';

describe('Employee API', () => {
  beforeAll(async () => {
    await prisma.employee.deleteMany();
  });

  afterAll(async () => {
    await prisma.employee.deleteMany();
    await prisma.$disconnect();
  });

  it('creates, retrieves, updates, and deletes an employee', async () => {
    // Create
    const createRes = await request(app)
      .post('/employees')
      .send({
        fullName: 'Test User',
        jobTitle: 'Software Engineer',
        country: 'Testland',
        salary: 90000,
        department: 'Engineering',
        employmentType: 'Full Time',
      })
      .expect(201);

    expect(createRes.body).toHaveProperty('id');
    const id = createRes.body.id;

    // Get list
    const listRes = await request(app).get('/employees?page=1&limit=10');
    expect(listRes.status).toBe(200);
    expect(Array.isArray(listRes.body.data)).toBe(true);

    // Get by id
    const getRes = await request(app).get(`/employees/${id}`);
    expect(getRes.status).toBe(200);
    expect(getRes.body.fullName).toBe('Test User');

    // Update
    const patchRes = await request(app)
      .patch(`/employees/${id}`)
      .send({ fullName: 'Updated User' });
    expect(patchRes.status).toBe(200);
    expect(patchRes.body.fullName).toBe('Updated User');

    // Delete
    await request(app).delete(`/employees/${id}`).expect(204);

    // Verify deleted
    await request(app).get(`/employees/${id}`).expect(404);
  }, 20000);

  it('returns insights summary', async () => {
    // Insert a known employee
    await prisma.employee.create({ data: { fullName: 'A', jobTitle: 'J', country: 'C', salary: 100, department: 'D', employmentType: 'Full Time' } });
    const res = await request(app).get('/insights/summary');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('total');
    expect(res.body).toHaveProperty('avgSalary');
  });
});
