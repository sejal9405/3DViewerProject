import mongoose from 'mongoose';

// In-memory sample building data (used when MongoDB is not connected)
export const sampleBuildingsData = [
    {
        _id: 'building-1',
        name: 'Modern Apartment',
        type: 'Residential',
        description: 'A sleek 3-story modern apartment with open floor plans.',
        thumbnail: '',
        features: ['Open Floor Plan', 'Rooftop Terrace', 'Smart Home', 'Parking', 'Gym'],
        metadata: {
            totalArea: 2400,
            builtYear: 2024,
            architect: 'Studio Arc',
            style: 'Modern',
            budget: 4500000,
            bedrooms: 4,
            bathrooms: 3,
        },
        floors: [
            {
                id: 'apt-f0', name: 'Ground Floor', level: 0, height: 3.5,
                cameraPosition: { x: 12, y: 5, z: 12 }, cameraTarget: { x: 0, y: 1.5, z: 0 },
                rooms: [
                    { id: 'apt-f0-r1', name: 'Living Room', type: 'Living', area: 320, materials: ['Italian Marble', 'Teak Wood'], capacity: 8, features: ['Smart TV Wall', 'Fireplace'], color: '#e8d5b7', position: { x: -2, y: 0.1, z: -1 }, size: { x: 5, y: 0.2, z: 4 } },
                    { id: 'apt-f0-r2', name: 'Kitchen', type: 'Kitchen', area: 180, materials: ['Granite', 'Steel'], capacity: 4, features: ['Island Counter', 'Built-in Oven'], color: '#d4c5a9', position: { x: 3, y: 0.1, z: -1 }, size: { x: 3.5, y: 0.2, z: 3 } },
                ],
            },
            {
                id: 'apt-f1', name: '1st Floor', level: 1, height: 3.2,
                cameraPosition: { x: 12, y: 8, z: 12 }, cameraTarget: { x: 0, y: 4.5, z: 0 },
                rooms: [
                    { id: 'apt-f1-r1', name: 'Master Bedroom', type: 'Bedroom', area: 280, materials: ['Teak Wood', 'Wallpaper'], capacity: 2, features: ['Walk-in Closet', 'Balcony'], color: '#c5b8d4', position: { x: -2, y: 0.1, z: -1 }, size: { x: 5, y: 0.2, z: 4 } },
                    { id: 'apt-f1-r2', name: 'Kids Room', type: 'Bedroom', area: 160, materials: ['Laminate'], capacity: 2, features: ['Study Desk'], color: '#b8d4c5', position: { x: 3, y: 0.1, z: -1 }, size: { x: 3.5, y: 0.2, z: 3 } },
                ],
            },
            {
                id: 'apt-f2', name: '2nd Floor', level: 2, height: 3.2,
                cameraPosition: { x: 12, y: 12, z: 12 }, cameraTarget: { x: 0, y: 8, z: 0 },
                rooms: [
                    { id: 'apt-f2-r1', name: 'Home Office', type: 'Study', area: 200, materials: ['Oak Wood'], capacity: 3, features: ['Shelves', 'Fiber Internet'], color: '#d4c8b8', position: { x: -2, y: 0.1, z: -1 }, size: { x: 5, y: 0.2, z: 3 } },
                    { id: 'apt-f2-r2', name: 'Rooftop Terrace', type: 'Outdoor', area: 300, materials: ['Deck Wood'], capacity: 10, features: ['BBQ Area', 'Garden'], color: '#96c896', position: { x: 3, y: 0.1, z: -1 }, size: { x: 3.5, y: 0.2, z: 3 } },
                ],
            },
        ],
    },
    {
        _id: 'building-2',
        name: 'Office Building',
        type: 'Commercial',
        description: 'A 4-story professional office building.',
        thumbnail: '',
        features: ['Elevator', 'Conference Hall', 'Cafeteria', 'Server Room'],
        metadata: {
            totalArea: 8000,
            builtYear: 2023,
            architect: 'UrbanDesign Co',
            style: 'Corporate',
            budget: 12000000,
            bedrooms: 0,
            bathrooms: 8,
        },
        floors: [
            {
                id: 'off-f0', name: 'Ground Floor - Lobby', level: 0, height: 4.5,
                cameraPosition: { x: 15, y: 6, z: 15 }, cameraTarget: { x: 0, y: 2, z: 0 },
                rooms: [
                    { id: 'off-f0-r1', name: 'Reception Hall', type: 'Reception', area: 500, materials: ['Granite', 'Glass'], capacity: 20, features: ['Reception Desk'], color: '#d4d4d8', position: { x: -3, y: 0.1, z: -2 }, size: { x: 6, y: 0.2, z: 5 } },
                    { id: 'off-f0-r2', name: 'Cafeteria', type: 'Cafeteria', area: 400, materials: ['Tiles', 'Wood'], capacity: 40, features: ['Coffee Bar'], color: '#e8d5b7', position: { x: 3.5, y: 0.1, z: -2 }, size: { x: 5, y: 0.2, z: 5 } },
                ],
            },
            {
                id: 'off-f1', name: '1st Floor - Open Office', level: 1, height: 3.5,
                cameraPosition: { x: 15, y: 9, z: 15 }, cameraTarget: { x: 0, y: 5.5, z: 0 },
                rooms: [
                    { id: 'off-f1-r1', name: 'Open Workspace', type: 'Workspace', area: 600, materials: ['Carpet'], capacity: 30, features: ['Sit-Stand Desks'], color: '#c5d4e3', position: { x: -3, y: 0.1, z: -2 }, size: { x: 6, y: 0.2, z: 5 } },
                    { id: 'off-f1-r2', name: 'Meeting Room', type: 'Meeting', area: 100, materials: ['Glass', 'Carpet'], capacity: 10, features: ['Smart Display'], color: '#b8c5d4', position: { x: 3.5, y: 0.1, z: -2 }, size: { x: 4, y: 0.2, z: 3 } },
                ],
            },
            {
                id: 'off-f2', name: '2nd Floor - Executive', level: 2, height: 3.5,
                cameraPosition: { x: 15, y: 13, z: 15 }, cameraTarget: { x: 0, y: 9.5, z: 0 },
                rooms: [
                    { id: 'off-f2-r1', name: 'Executive Suite', type: 'Office', area: 300, materials: ['Hardwood', 'Leather'], capacity: 5, features: ['Private Bathroom', 'City View'], color: '#c8b896', position: { x: -3, y: 0.1, z: -2 }, size: { x: 5, y: 0.2, z: 4 } },
                    { id: 'off-f2-r2', name: 'Board Room', type: 'Conference', area: 250, materials: ['Mahogany'], capacity: 20, features: ['Projector'], color: '#b8a896', position: { x: 3, y: 0.1, z: -2 }, size: { x: 5, y: 0.2, z: 4 } },
                ],
            },
            {
                id: 'off-f3', name: '3rd Floor - Tech', level: 3, height: 3.5,
                cameraPosition: { x: 15, y: 16, z: 15 }, cameraTarget: { x: 0, y: 13, z: 0 },
                rooms: [
                    { id: 'off-f3-r1', name: 'Server Room', type: 'Technical', area: 200, materials: ['Raised Floor'], capacity: 3, features: ['Climate Control'], color: '#96a8b8', position: { x: -3, y: 0.1, z: -1 }, size: { x: 4, y: 0.2, z: 3 } },
                    { id: 'off-f3-r2', name: 'Innovation Lab', type: 'Lab', area: 350, materials: ['Epoxy', 'Glass'], capacity: 15, features: ['3D Printers', 'VR Station'], color: '#a8c8b8', position: { x: 2, y: 0.1, z: -1 }, size: { x: 6, y: 0.2, z: 4 } },
                ],
            },
        ],
    },
    {
        _id: 'building-3',
        name: 'Villa House',
        type: 'Residential',
        description: 'A luxurious 2-story villa with private pool.',
        thumbnail: '',
        features: ['Private Pool', 'Garden', 'Home Theater', 'Smart Home'],
        metadata: {
            totalArea: 4500,
            builtYear: 2025,
            architect: 'Prestige Designs',
            style: 'Luxury',
            budget: 18000000,
            bedrooms: 5,
            bathrooms: 5,
        },
        floors: [
            {
                id: 'villa-f0', name: 'Ground Floor', level: 0, height: 4,
                cameraPosition: { x: 18, y: 8, z: 18 }, cameraTarget: { x: 0, y: 2, z: 0 },
                rooms: [
                    { id: 'villa-f0-r1', name: 'Grand Living', type: 'Living', area: 600, materials: ['Italian Marble', 'Crystal'], capacity: 15, features: ['Double Height Ceiling', 'Fireplace'], color: '#e8d5b7', position: { x: -3, y: 0.1, z: -2 }, size: { x: 7, y: 0.2, z: 5 } },
                    { id: 'villa-f0-r2', name: 'Chef Kitchen', type: 'Kitchen', area: 300, materials: ['Quartz Countertop'], capacity: 6, features: ['Double Oven', 'Walk-in Pantry'], color: '#d4c5a9', position: { x: 4.5, y: 0.1, z: -2 }, size: { x: 4, y: 0.2, z: 4 } },
                    { id: 'villa-f0-r3', name: 'Pool Area', type: 'Outdoor', area: 400, materials: ['Pool Tiles'], capacity: 10, features: ['Infinity Pool', 'Jacuzzi'], color: '#7ec8e3', position: { x: 4.5, y: 0.05, z: 3 }, size: { x: 4, y: 0.1, z: 4 } },
                ],
            },
            {
                id: 'villa-f1', name: '1st Floor', level: 1, height: 3.5,
                cameraPosition: { x: 18, y: 12, z: 18 }, cameraTarget: { x: 0, y: 6, z: 0 },
                rooms: [
                    { id: 'villa-f1-r1', name: 'Royal Master Suite', type: 'Bedroom', area: 450, materials: ['Hardwood', 'Silk', 'Gold'], capacity: 2, features: ['King Bed', 'Walk-in Closet', 'Ensuite Spa'], color: '#c5b8d4', position: { x: -3, y: 0.1, z: -2 }, size: { x: 6, y: 0.2, z: 5 } },
                    { id: 'villa-f1-r2', name: 'VIP Guest Suite', type: 'Bedroom', area: 280, materials: ['Bamboo Floor'], capacity: 2, features: ['Ensuite', 'Garden View'], color: '#b8d4c5', position: { x: 3.5, y: 0.1, z: -2 }, size: { x: 5, y: 0.2, z: 4 } },
                ],
            },
        ],
    },
];

export async function seedDatabase() {
    try {
        const { Building } = await import('./models/Building');
        const count = await Building.countDocuments();

        if (count === 0) {
            console.log('📦 Seeding database with sample buildings...');

            // Remove _id from sample data since MongoDB will generate its own
            const dataToSeed = sampleBuildingsData.map(({ _id, ...rest }) => rest);
            await Building.insertMany(dataToSeed);

            console.log(`✅ Seeded ${dataToSeed.length} buildings`);
        } else {
            console.log(`📦 Database already has ${count} buildings`);
        }
    } catch (err) {
        console.error('Error seeding database:', err);
    }
}
