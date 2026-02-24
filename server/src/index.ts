import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import buildingRoutes from './routes/buildings';
import { seedDatabase } from './seed';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/buildings', buildingRoutes);

// Health check
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Connect to MongoDB and start server
async function start() {
    const mongoUri = process.env.MONGODB_URI;

    if (mongoUri) {
        try {
            await mongoose.connect(mongoUri);
            console.log('✅ Connected to MongoDB');

            // Seed database if empty
            await seedDatabase();
        } catch (err) {
            console.warn('⚠️ MongoDB connection failed, running with in-memory data');
            console.warn(err);
        }
    } else {
        console.log('ℹ️ No MONGODB_URI set, running with in-memory data');
    }

    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
}

start();
