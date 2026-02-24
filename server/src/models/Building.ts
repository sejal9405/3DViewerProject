import mongoose, { Schema, Document } from 'mongoose';

interface IRoom {
    id: string;
    name: string;
    type: string;
    area: number;
    materials: string[];
    capacity: number;
    features: string[];
    color: string;
    position: { x: number; y: number; z: number };
    size: { x: number; y: number; z: number };
}

interface IFloor {
    id: string;
    name: string;
    level: number;
    height: number;
    cameraPosition: { x: number; y: number; z: number };
    cameraTarget: { x: number; y: number; z: number };
    rooms: IRoom[];
}

export interface IBuilding extends Document {
    name: string;
    type: string;
    description: string;
    floors: IFloor[];
    metadata: {
        totalArea: number;
        builtYear: number;
        architect: string;
        style: string;
        budget: number;
        bedrooms: number;
        bathrooms: number;
    };
    features: string[];
    thumbnail: string;
}

const Vector3Schema = new Schema({
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    z: { type: Number, required: true },
}, { _id: false });

const RoomSchema = new Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    type: { type: String, required: true },
    area: { type: Number, required: true },
    materials: [String],
    capacity: { type: Number, default: 0 },
    features: [String],
    color: { type: String, default: '#cccccc' },
    position: { type: Vector3Schema, required: true },
    size: { type: Vector3Schema, required: true },
}, { _id: false });

const FloorSchema = new Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    level: { type: Number, required: true },
    height: { type: Number, default: 3.5 },
    cameraPosition: { type: Vector3Schema, required: true },
    cameraTarget: { type: Vector3Schema, required: true },
    rooms: [RoomSchema],
}, { _id: false });

const BuildingSchema = new Schema({
    name: { type: String, required: true },
    type: { type: String, required: true },
    description: { type: String, default: '' },
    floors: [FloorSchema],
    metadata: {
        totalArea: { type: Number, default: 0 },
        builtYear: { type: Number, default: 2024 },
        architect: { type: String, default: 'Unknown' },
        style: { type: String, default: 'Modern' },
        budget: { type: Number, default: 0 },
        bedrooms: { type: Number, default: 0 },
        bathrooms: { type: Number, default: 0 },
    },
    features: [String],
    thumbnail: { type: String, default: '' },
}, {
    timestamps: true,
});

export const Building = mongoose.model<IBuilding>('Building', BuildingSchema);
