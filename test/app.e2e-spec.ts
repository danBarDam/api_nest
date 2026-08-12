import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('UsersController (e2e)', () => {
  let app: INestApplication;
  let createdId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/users (POST) deve criar um usuário', async () => {
    const response = await request(app.getHttpServer())
      .post('/users')
      .send({ name: 'Fulano de Tal', email: 'fulano@teste.com' })
      .expect(201);

    expect(response.body).toHaveProperty('id');
    createdId = response.body.id;
  });

  it('/users (POST) deve rejeitar e-mail inválido', () => {
    return request(app.getHttpServer())
      .post('/users')
      .send({ name: 'Fulano', email: 'nao-e-um-email' })
      .expect(400);
  });

  it('/users (GET) deve listar todos os usuários', async () => {
    const response = await request(app.getHttpServer()).get('/users').expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  it('/users/:id (GET) deve retornar um usuário específico', () => {
    return request(app.getHttpServer()).get(`/users/${createdId}`).expect(200);
  });

  it('/users/:id (GET) deve retornar 404 para usuário inexistente', () => {
    return request(app.getHttpServer())
      .get('/users/3fa85f64-5717-4562-b3fc-2c963f66afa6')
      .expect(404);
  });

  it('/users/:id (DELETE) deve remover um usuário', () => {
    return request(app.getHttpServer()).delete(`/users/${createdId}`).expect(204);
  });

  it('/users/:id (GET) deve retornar 404 após remoção', () => {
    return request(app.getHttpServer()).get(`/users/${createdId}`).expect(404);
  });
});
