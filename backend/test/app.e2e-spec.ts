import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';

interface CandidateResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  createdAt: string;
}

describe('Candidates API (e2e)', () => {
  let app: INestApplication<App>;

  const validCandidate = {
    firstName: 'Andrew',
    lastName: 'Test',
    email: 'andrew@example.com',
    phone: '+380123456789',
  };

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    await app.init();
  });

  beforeEach(async () => {
    await request(app.getHttpServer()).delete('/candidates').expect(200);
  });

  afterAll(async () => {
    await app.close();
  });

  it('POST /candidates — creates a candidate', async () => {
    const response = await request(app.getHttpServer())
      .post('/candidates')
      .send(validCandidate)
      .expect(201);

    const candidate = response.body as CandidateResponse;

    expect(candidate).toMatchObject(validCandidate);
    expect(candidate.id).toBeDefined();
  });

  it('GET /candidates — returns all candidates', async () => {
    await request(app.getHttpServer())
      .post('/candidates')
      .send(validCandidate)
      .expect(201);

    const response = await request(app.getHttpServer())
      .get('/candidates')
      .expect(200);

    const candidates = response.body as CandidateResponse[];

    expect(candidates).toHaveLength(1);
    expect(candidates[0].email).toBe(validCandidate.email);
  });

  it('GET /candidates/:id — returns a candidate', async () => {
    const createdResponse = await request(app.getHttpServer())
      .post('/candidates')
      .send(validCandidate)
      .expect(201);

    const created = createdResponse.body as CandidateResponse;

    const response = await request(app.getHttpServer())
      .get(`/candidates/${created.id}`)
      .expect(200);

    const candidate = response.body as CandidateResponse;

    expect(candidate.email).toBe(validCandidate.email);
  });

  it('PATCH /candidates/:id — updates a candidate', async () => {
    const createdResponse = await request(app.getHttpServer())
      .post('/candidates')
      .send(validCandidate)
      .expect(201);

    const created = createdResponse.body as CandidateResponse;

    const response = await request(app.getHttpServer())
      .patch(`/candidates/${created.id}`)
      .send({ firstName: 'Updated' })
      .expect(200);

    const candidate = response.body as CandidateResponse;

    expect(candidate.firstName).toBe('Updated');
    expect(candidate.lastName).toBe(validCandidate.lastName);
  });

  it('POST /candidates — rejects duplicate email', async () => {
    await request(app.getHttpServer())
      .post('/candidates')
      .send(validCandidate)
      .expect(201);

    await request(app.getHttpServer())
      .post('/candidates')
      .send(validCandidate)
      .expect(409);
  });

  it('POST /candidates — rejects invalid email', async () => {
    await request(app.getHttpServer())
      .post('/candidates')
      .send({
        ...validCandidate,
        email: 'invalid-email',
      })
      .expect(400);
  });

  it('POST /candidates — rejects unknown fields', async () => {
    await request(app.getHttpServer())
      .post('/candidates')
      .send({
        ...validCandidate,
        age: 20,
      })
      .expect(400);
  });

  it('DELETE /candidates/:id — deletes a candidate', async () => {
    const createdResponse = await request(app.getHttpServer())
      .post('/candidates')
      .send(validCandidate)
      .expect(201);

    const created = createdResponse.body as CandidateResponse;

    await request(app.getHttpServer())
      .delete(`/candidates/${created.id}`)
      .expect(204);

    await request(app.getHttpServer())
      .get(`/candidates/${created.id}`)
      .expect(404);
  });

  it('POST /candidates — rejects email a@b.c', async () => {
    await request(app.getHttpServer())
      .post('/candidates')
      .send({
        ...validCandidate,
        email: 'a@b.c',
      })
      .expect(400);
  });
});
