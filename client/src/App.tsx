import { useEffect, Suspense } from 'react';
import ThreeCanvas from './components/ThreeCanvas';
import ControlPanel from './components/ControlPanel';
import InfoPanel from './components/InfoPanel';
import ThemeToggle from './components/ThemeToggle';
import AIRecommendation from './components/AIRecommendation';
import LoadingScreen from './components/LoadingScreen';
import { useBuildingModel } from './hooks/useBuildingModel';
import { useViewerStore } from './stores/viewerStore';

export default function App() {
    const { isDayMode, isLoading, selectedBuilding } = useViewerStore();
    useBuildingModel();

    useEffect(() => {
        // Force theme classes on the body for reliable styling
        document.body.className = isDayMode ? 'light bg-surface-50' : 'dark bg-surface-950';
        document.documentElement.className = isDayMode ? 'light' : 'dark';
    }, [isDayMode]);

    return (
        <div className="fixed inset-0 w-full h-full bg-inherit overflow-hidden select-none">

            {/* 3D Scene Layer */}
            <div className="absolute inset-0 z-0">
                <Suspense fallback={
                    <div className="absolute inset-0 flex items-center justify-center bg-stone-900 text-stone-500 font-mono text-xs uppercase tracking-widest">
                        Initializing 3D Engine...
                    </div>
                }>
                    <ThreeCanvas />
                </Suspense>
            </div>

            {/* Loading Overlay */}
            <LoadingScreen />

            {/* UI Interaction Layer - Fixed Overlays */}
            <div className="relative z-50 w-full h-full pointer-events-none">
                <div className="pointer-events-auto">
                    <ControlPanel />
                    <InfoPanel />
                    <ThemeToggle />
                    <AIRecommendation />
                </div>

                {/* Branding - Bottom Left */}
                <div className={`fixed bottom-6 left-24 z-20 pointer-events-none transition-all duration-700
          ${isLoading ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-[#92400e] flex items-center justify-center text-white font-black text-sm shadow-xl border border-white/10">B</div>
                        <div>
                            <div className={`text-[10px] font-black uppercase tracking-[0.3em] leading-none mb-1
                ${isDayMode ? 'text-stone-400' : 'text-stone-600'}`}>Science Exhibition</div>
                            <div className={`text-sm font-bold leading-none
                ${isDayMode ? 'text-stone-900' : 'text-stone-100'}`}>3D Building Viewer 2025</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Fail-safe Background for Night Mode */}
            {!isDayMode && <div className="absolute inset-0 -z-10 bg-[#0c0a09]" />}
        </div>
    );
}
