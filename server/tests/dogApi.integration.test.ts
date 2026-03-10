
import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { app } from '../index';

beforeEach(() => {
  vi.restoreAllMocks();
});

describe('Dog API integration tests', () => {
  it('returns random dog image successfully', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({
        message: 'https://images.dog.ceo/breeds/hound-english/n02089973_1006.jpg',
        status: 'success'
      })
    } as Response);

    const response = await request(app).get('/api/dogs/random');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toBeDefined();
    expect(response.body.data.imageUrl).toBeDefined();
    expect(typeof response.body.data.imageUrl).toBe('string');
  });

  it('returns 404 and correct error for invalid route', async () => {
    const response = await request(app).get('/api/dogs/invalid');

    expect(response.status).toBe(404);
    expect(response.body.error).toBeDefined();
    expect(response.body.error).toBe('Route not found');
  });
});