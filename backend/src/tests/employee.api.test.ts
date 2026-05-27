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

  it('returns insights summary and breakdowns', async () => {
    // Insert known employees
    await prisma.employee.createMany({
      data: [
        { fullName: 'A', jobTitle: 'Developer', country: 'USA', salary: 100, department: 'D', employmentType: 'Full Time' },
        { fullName: 'B', jobTitle: 'Developer', country: 'USA', salary: 200, department: 'D', employmentType: 'Full Time' },
        { fullName: 'C', jobTitle: 'Designer', country: 'Canada', salary: 150, department: 'D', employmentType: 'Contract' },
      ],
    });

    const summaryRes = await request(app).get('/insights/summary');
    expect(summaryRes.status).toBe(200);
    expect(summaryRes.body).toEqual(
      expect.objectContaining({
        total: expect.any(Number),
        avgSalary: expect.any(Number),
        minSalary: expect.any(Number),
        maxSalary: expect.any(Number),
      })
    );

    const byCountryRes = await request(app).get('/insights/by-country');
    expect(byCountryRes.status).toBe(200);
    expect(Array.isArray(byCountryRes.body)).toBe(true);
    expect(byCountryRes.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ country: 'USA', avgSalary: expect.any(Number), count: expect.any(Number) }),
        expect.objectContaining({ country: 'Canada', avgSalary: expect.any(Number), count: expect.any(Number) }),
      ])
    );

    const byJobRes = await request(app).get('/insights/by-job');
    expect(byJobRes.status).toBe(200);
    expect(Array.isArray(byJobRes.body)).toBe(true);
    expect(byJobRes.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ jobTitle: 'Developer', avgSalary: expect.any(Number), count: expect.any(Number) }),
        expect.objectContaining({ jobTitle: 'Designer', avgSalary: expect.any(Number), count: expect.any(Number) }),
      ])
    );

    const byJobCountryRes = await request(app).get('/insights/by-job?country=USA');
    expect(byJobCountryRes.status).toBe(200);
    expect(byJobCountryRes.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ jobTitle: 'Developer', avgSalary: expect.any(Number), count: expect.any(Number) }),
      ])
    );
  });
});
