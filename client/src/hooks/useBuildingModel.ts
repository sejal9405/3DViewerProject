import { useEffect, useCallback } from 'react';
import { useViewerStore } from '../stores/viewerStore';
import type { Building } from '../types';
import { sampleBuildings } from '../data/buildings';

export function useBuildingModel() {
    const {
        setBuildings,
        selectBuilding,
        setLoading,
        setLoadingProgress,
        setError,
        buildings,
        selectedBuilding,
    } = useViewerStore();

    // Load building data (from API or fallback to local data)
    const loadBuildings = useCallback(async () => {
        setLoading(true);
        setLoadingProgress(0);
        setError(null);

        try {
            // Simulate progressive loading
            for (let i = 0; i <= 60; i += 15) {
                await new Promise(r => setTimeout(r, 100));
                setLoadingProgress(i);
            }

            let data: Building[] = [];

            try {
                const response = await fetch('/api/buildings');
                if (response.ok) {
                    data = await response.json();
                }
            } catch {
                // Backend not available, use local data
                console.log('Backend not available, using local building data');
            }

            if (data.length === 0) {
                data = sampleBuildings;
            }

            setLoadingProgress(80);
            await new Promise(r => setTimeout(r, 200));

            setBuildings(data);
            if (data.length > 0) {
                selectBuilding(data[0]);
            }

            setLoadingProgress(100);
            await new Promise(r => setTimeout(r, 300));
            setLoading(false);
        } catch (err) {
            setError('Failed to load building data. Please refresh.');
            setLoading(false);
        }
    }, [setBuildings, selectBuilding, setLoading, setLoadingProgress, setError]);

    useEffect(() => {
        loadBuildings();
    }, [loadBuildings]);

    return {
        buildings,
        selectedBuilding,
        reload: loadBuildings,
    };
}
