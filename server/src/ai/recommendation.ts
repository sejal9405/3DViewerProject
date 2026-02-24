interface RecommendationInput {
    budget: number;
    rooms: number;
    style: string;
}

interface BuildingData {
    _id: string;
    name: string;
    type: string;
    floors: Array<{ rooms: any[] }>;
    metadata: {
        budget: number;
        totalArea: number;
        style: string;
    };
}

interface RecommendationResult {
    buildingId: string;
    name: string;
    score: number;
    reasons: string[];
}

export function getRecommendations(
    input: RecommendationInput,
    buildings: BuildingData[]
): RecommendationResult[] {
    const results = buildings.map((building) => {
        let score = 0;
        const reasons: string[] = [];

        // Budget scoring (40% weight)
        const budgetDiff = Math.abs(building.metadata.budget - input.budget) / building.metadata.budget;
        if (budgetDiff < 0.2) {
            score += 40;
            reasons.push('Excellent budget match');
        } else if (budgetDiff < 0.5) {
            score += 25;
            reasons.push('Good budget range');
        } else if (input.budget >= building.metadata.budget) {
            score += 15;
            reasons.push('Within budget');
        } else {
            score += 5;
            reasons.push('Budget stretch needed');
        }

        // Room count scoring (30% weight)
        const totalRooms = building.floors.reduce((acc, f) => acc + f.rooms.length, 0);
        const roomDiff = Math.abs(totalRooms - input.rooms);
        if (roomDiff <= 1) {
            score += 30;
            reasons.push(`Perfect room count (${totalRooms} rooms)`);
        } else if (roomDiff <= 3) {
            score += 20;
            reasons.push(`Close room count (${totalRooms} rooms)`);
        } else {
            score += 10;
            reasons.push(`${totalRooms} rooms available`);
        }

        // Style scoring (30% weight)
        if (building.metadata.style.toLowerCase() === input.style.toLowerCase()) {
            score += 30;
            reasons.push('Perfect style match');
        } else if (
            (input.style === 'Modern' && building.metadata.style === 'Corporate') ||
            (input.style === 'Luxury' && building.metadata.style === 'Modern')
        ) {
            score += 20;
            reasons.push('Similar style aesthetic');
        } else {
            score += 10;
            reasons.push(`${building.metadata.style} style`);
        }

        return {
            buildingId: building._id,
            name: building.name,
            score,
            reasons,
        };
    });

    return results.sort((a, b) => b.score - a.score);
}
