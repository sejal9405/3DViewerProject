import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import { getRecommendations } from '../ai/recommendation';
import { sampleBuildingsData } from '../seed';

const router = Router();

// Helper: check if MongoDB is connected
function isDbConnected(): boolean {
    return mongoose.connection.readyState === 1;
}

// GET /api/buildings - List all buildings
router.get('/', async (_req: Request, res: Response) => {
    try {
        if (isDbConnected()) {
            const { Building } = await import('../models/Building');
            const buildings = await Building.find().lean();
            return res.json(buildings);
        }
        // Fallback: in-memory data
        return res.json(sampleBuildingsData);
    } catch (err) {
        console.error('Error fetching buildings:', err);
        return res.status(500).json({ error: 'Failed to fetch buildings' });
    }
});

// GET /api/buildings/:id - Get building by ID
router.get('/:id', async (req: Request, res: Response) => {
    try {
        if (isDbConnected()) {
            const { Building } = await import('../models/Building');
            const building = await Building.findById(req.params.id).lean();
            if (!building) return res.status(404).json({ error: 'Building not found' });
            return res.json(building);
        }
        // Fallback
        const building = sampleBuildingsData.find(b => b._id === req.params.id);
        if (!building) return res.status(404).json({ error: 'Building not found' });
        return res.json(building);
    } catch (err) {
        console.error('Error fetching building:', err);
        return res.status(500).json({ error: 'Failed to fetch building' });
    }
});

// POST /api/buildings/recommend - AI recommendations
router.post('/recommend', async (req: Request, res: Response) => {
    try {
        const { budget, rooms, style } = req.body;

        if (!budget || !rooms || !style) {
            return res.status(400).json({ error: 'Missing required fields: budget, rooms, style' });
        }

        let buildings: any[];

        if (isDbConnected()) {
            const { Building } = await import('../models/Building');
            buildings = await Building.find().lean();
        } else {
            buildings = sampleBuildingsData;
        }

        const recommendations = getRecommendations(
            { budget: Number(budget), rooms: Number(rooms), style: String(style) },
            buildings
        );

        return res.json(recommendations);
    } catch (err) {
        console.error('Error getting recommendations:', err);
        return res.status(500).json({ error: 'Failed to get recommendations' });
    }
});

// POST /api/buildings/interaction - Log user interaction
router.post('/interaction', async (req: Request, res: Response) => {
    try {
        const { buildingId, action, details } = req.body;
        console.log(`📊 Interaction: ${action} on building ${buildingId}`, details);
        return res.json({ success: true });
    } catch (err) {
        return res.status(500).json({ error: 'Failed to log interaction' });
    }
});

export default router;
