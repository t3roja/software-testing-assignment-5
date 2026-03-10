
import { describe, it, expect, vi, beforeEach } from 'vitest';
import * as dogService from '../services/dogService';
import * as dogController from '../controllers/dogController';

beforeEach(() => {
    vi.clearAllMocks();
});

describe('dogController tests', () => {

    it('positive controller test', async () => {
        const mockServiceData = {
            imageUrl: 'https://mock-controller.jpg',
            status: 'success'
        };

        vi.spyOn(dogService, 'getRandomDogImage').mockResolvedValue(mockServiceData as any);

        const req: any = {};
        const res: any = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn()
        };

        await dogController.getDogImage(req, res);

        expect(res.json).toHaveBeenCalledWith({
            success: true,
            data: mockServiceData
        });
        expect(res.status).not.toHaveBeenCalled();
    });

});