
import { describe, it, expect, vi, beforeEach } from 'vitest';

global.fetch = vi.fn();

beforeEach(() => {
    vi.clearAllMocks();
});

describe('dogService tests', () => {

    it('positive service test', async () => {
        const mockData = {
            message: 'https://images.dog.ceo/breeds/terrier-border/n02093754_2207.jpg',
            status: 'success'
        };

        (fetch as any).mockResolvedValue({
            ok: true,
            json: async () => mockData
        });

        const { getRandomDogImage } = await import('../services/dogService');
        const result = await getRandomDogImage();

        expect(result.imageUrl).toBe(mockData.message);
        expect(result.status).toBe(mockData.status);
        expect(fetch).toHaveBeenCalledOnce();
    });

    it('negative service test', async () => {
        (fetch as any).mockResolvedValue({
            ok: false,
            status: 500
        });

        const { getRandomDogImage } = await import('../services/dogService');
        await expect(getRandomDogImage())
            .rejects
            .toThrow('Failed to fetch dog image: Dog API returned status 500');
    });

});