/**
 * Authentication Tests
 */

import request from 'supertest';
import app from '../server.js';
import User from '../models/User.js';

describe('Authentication', () => {
  beforeEach(async () => {
    await User.deleteMany({});
  });

  describe('POST /api/auth/register', () => {
    it('should register a new user', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Test User',
          email: 'test@example.com',
          password: 'Test123!@#',
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.user).toHaveProperty('email', 'test@example.com');
      expect(res.body).toHaveProperty('accessToken');
    });

    it('should not register duplicate email', async () => {
      await User.create({
        name: 'Existing',
        email: 'test@example.com',
        password: 'Test123!@#',
      });

      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Test User',
          email: 'test@example.com',
          password: 'Test123!@#',
        });

      expect(res.statusCode).toBe(400);
    });
  });

  describe('POST /api/auth/login', () => {
    it('should login existing user', async () => {
      await User.create({
        name: 'Test User',
        email: 'test@example.com',
        password: 'Test123!@#',
      });

      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'Test123!@#',
        });

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('accessToken');
    });

    it('should reject invalid password', async () => {
      await User.create({
        name: 'Test User',
        email: 'test@example.com',
        password: 'Test123!@#',
      });

      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'WrongPassword123!',
        });

      expect(res.statusCode).toBe(401);
    });
  });
});
