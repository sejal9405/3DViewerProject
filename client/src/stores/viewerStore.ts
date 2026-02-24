import { create } from 'zustand';
import type { Building, SelectedPart, Vector3 } from '../types';

interface ViewerState {
    // Building data
    buildings: Building[];
    selectedBuilding: Building | null;
    isLoading: boolean;
    loadingProgress: number;
    error: string | null;

    // 3D viewer state
    selectedPart: SelectedPart | null;
    hoveredPart: string | null;
    currentFloor: number;
    isDayMode: boolean;
    showAllFloors: boolean;
    autoRotate: boolean;

    // Camera
    cameraPosition: Vector3;
    cameraTarget: Vector3;
    shouldAnimateCamera: boolean;

    // UI state
    showInfoPanel: boolean;
    showAIPanel: boolean;
    isMobileMenuOpen: boolean;
    isPlanMode: boolean;

    // Custom Model
    customModelUrl: string | null;

    // Actions
    setBuildings: (buildings: Building[]) => void;
    selectBuilding: (building: Building | null) => void;
    selectPart: (part: SelectedPart | null) => void;
    setHoveredPart: (id: string | null) => void;
    setFloor: (level: number) => void;
    setCustomModel: (url: string | null) => void;
    toggleTheme: () => void;
    toggleAutoRotate: () => void;
    togglePlanMode: () => void;
    toggleAllFloors: () => void;
    resetView: () => void;
    setLoading: (loading: boolean) => void;
    setLoadingProgress: (progress: number) => void;
    setError: (error: string | null) => void;
    setCameraPosition: (pos: Vector3, target: Vector3) => void;
    toggleInfoPanel: () => void;
    toggleAIPanel: () => void;
    toggleMobileMenu: () => void;
}

const DEFAULT_CAMERA_POSITION: Vector3 = { x: 15, y: 12, z: 15 };
const DEFAULT_CAMERA_TARGET: Vector3 = { x: 0, y: 3, z: 0 };

export const useViewerStore = create<ViewerState>((set, get) => ({
    // Initial state
    buildings: [],
    selectedBuilding: null,
    isLoading: true,
    loadingProgress: 0,
    error: null,

    selectedPart: null,
    hoveredPart: null,
    currentFloor: -1, // -1 means all floors
    isDayMode: true,
    showAllFloors: true,
    autoRotate: false,
    isPlanMode: false,

    cameraPosition: DEFAULT_CAMERA_POSITION,
    cameraTarget: DEFAULT_CAMERA_TARGET,
    shouldAnimateCamera: false,

    showInfoPanel: true,
    showAIPanel: false,
    isMobileMenuOpen: false,

    customModelUrl: null,

    // Actions
    setBuildings: (buildings) => set({ buildings }),

    selectBuilding: (building) => set({
        selectedBuilding: building,
        customModelUrl: null, // Reset custom model when selecting a preset
        selectedPart: null,
        currentFloor: -1,
        showAllFloors: true,
        cameraPosition: DEFAULT_CAMERA_POSITION,
        cameraTarget: DEFAULT_CAMERA_TARGET,
        shouldAnimateCamera: true,
        autoRotate: false,
        isPlanMode: false,
    }),

    selectPart: (part) => set({
        selectedPart: part,
        showInfoPanel: part !== null,
    }),

    setHoveredPart: (id) => set({ hoveredPart: id }),

    setFloor: (level) => {
        const { selectedBuilding } = get();
        if (level === -1) {
            set({
                currentFloor: -1,
                showAllFloors: true,
                cameraPosition: DEFAULT_CAMERA_POSITION,
                cameraTarget: DEFAULT_CAMERA_TARGET,
                shouldAnimateCamera: true,
                isPlanMode: false,
            });
            return;
        }
        if (selectedBuilding) {
            const floor = selectedBuilding.floors.find(f => f.level === level);
            if (floor) {
                set({
                    currentFloor: level,
                    showAllFloors: false,
                    cameraPosition: floor.cameraPosition,
                    cameraTarget: floor.cameraTarget,
                    shouldAnimateCamera: true,
                });
            }
        } else {
            // If custom model, just update the index but we'll handle clipping/hiding in BuildingViewer
            set({ currentFloor: level, showAllFloors: level === -1 });
        }
    },

    setCustomModel: (url) => set({
        customModelUrl: url,
        selectedBuilding: null, // Clear preset building
        selectedPart: null,
        currentFloor: -1,
        showAllFloors: true,
        autoRotate: false,
        isPlanMode: false,
    }),

    toggleTheme: () => set((state) => ({ isDayMode: !state.isDayMode })),

    toggleAutoRotate: () => set((state) => ({ autoRotate: !state.autoRotate })),

    togglePlanMode: () => {
        const isPlan = !get().isPlanMode;
        if (isPlan) {
            set({
                isPlanMode: true,
                autoRotate: false,
                cameraPosition: { x: 0, y: 40, z: 0 },
                cameraTarget: { x: 0, y: 0, z: 0 },
                shouldAnimateCamera: true,
            });
        } else {
            set({ isPlanMode: false });
        }
    },

    toggleAllFloors: () => set((state) => ({
        showAllFloors: !state.showAllFloors,
        currentFloor: state.showAllFloors ? 0 : -1,
    })),

    resetView: () => set({
        selectedPart: null,
        hoveredPart: null,
        currentFloor: -1,
        showAllFloors: true,
        cameraPosition: DEFAULT_CAMERA_POSITION,
        cameraTarget: DEFAULT_CAMERA_TARGET,
        shouldAnimateCamera: true,
        autoRotate: false,
        isPlanMode: false,
    }),

    setLoading: (loading) => set({ isLoading: loading }),
    setLoadingProgress: (progress) => set({ loadingProgress: progress }),
    setError: (error) => set({ error }),

    setCameraPosition: (pos, target) => set({
        cameraPosition: pos,
        cameraTarget: target,
        shouldAnimateCamera: true,
        isPlanMode: false,
    }),

    toggleInfoPanel: () => set((state) => ({ showInfoPanel: !state.showInfoPanel })),
    toggleAIPanel: () => set((state) => ({ showAIPanel: !state.showAIPanel })),
    toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
}));
