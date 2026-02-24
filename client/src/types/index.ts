// Types for the Building Viewer application

export interface Vector3 {
    x: number;
    y: number;
    z: number;
}

export interface Room {
    id: string;
    name: string;
    type: string;
    area: number;
    materials: string[];
    capacity: number;
    features: string[];
    color: string;
    position: Vector3;
    size: Vector3;
}

export interface Floor {
    id: string;
    name: string;
    level: number;
    cameraPosition: Vector3;
    cameraTarget: Vector3;
    rooms: Room[];
    height: number;
}

export interface BuildingMetadata {
    totalArea: number;
    builtYear: number;
    architect: string;
    style: string;
    budget: number;
    bedrooms: number;
    bathrooms: number;
}

export interface Building {
    _id: string;
    name: string;
    type: string;
    description: string;
    floors: Floor[];
    metadata: BuildingMetadata;
    features: string[];
    thumbnail: string;
}

export interface SelectedPart {
    meshId: string;
    name: string;
    type: 'floor' | 'room' | 'wall' | 'window' | 'roof';
    floorLevel: number;
    floorName: string;
    details: {
        area?: number;
        materials?: string[];
        capacity?: number;
        features?: string[];
        roomType?: string;
    };
}

export interface AIRecommendation {
    building: Building;
    score: number;
    reasons: string[];
}

export interface RecommendationInput {
    budget: number;
    rooms: number;
    style: string;
}
