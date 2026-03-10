import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import express from 'express';
import * as dogService from '../services/dogService';
import dogRoutes from '../routes/dogRoutes';

beforeEach(() => {
    vi.clearAllMocks();
});

describe('dogRoutes tests', () => {

    it('positive route test', async () => {
        vi.spyOn(dogService, 'getRandomDogImage').mockResolvedValue({
            imageUrl: 'https://images.dog.ceo/breeds/terrier-border/n02093754_2207.jpg',
            status: 'success'
        });

        const app = express();
        app.use('/api/dogs', dogRoutes);

        const response = await request(app).get('/api/dogs/random');

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.imageUrl).toBe('https://images.dog.ceo/breeds/terrier-border/n02093754_2207.jpg');
    });

    it('negative route test', async () => {
        vi.spyOn(dogService, 'getRandomDogImage').mockRejectedValue(new Error('Failed to fetch dog image: Network error'));

        const app = express();
        app.use('/api/dogs', dogRoutes);

        const response = await request(app).get('/api/dogs/random');

        expect(response.status).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.error).toBe('Failed to fetch dog image: Network error');
    });

});