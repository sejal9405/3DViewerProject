import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useViewerStore } from '../stores/viewerStore';

export default function ControlPanel() {
    const {
        selectedBuilding,
        buildings,
        currentFloor,
        isDayMode,
        showAllFloors,
        customModelUrl,
        isPlanMode,
    } = useViewerStore();

    const selectBuilding = useViewerStore((s) => s.selectBuilding);
    const setFloor = useViewerStore((s) => s.setFloor);
    const resetView = useViewerStore((s) => s.resetView);
    const toggleAIPanel = useViewerStore((s) => s.toggleAIPanel);
    const toggleAutoRotate = useViewerStore((s) => s.toggleAutoRotate);
    const togglePlanMode = useViewerStore((s) => s.togglePlanMode);
    const setCustomModel = useViewerStore((s) => s.setCustomModel);
    const setCameraPosition = useViewerStore((s) => s.setCameraPosition);
    const { autoRotate } = useViewerStore();

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setCustomModel(url);
            e.target.value = '';
        }
    };

    const bg = 'bg-white/95 backdrop-blur-xl border border-stone-200/50 shadow-2xl';
    const textBase = 'text-stone-900';
    const textMuted = 'text-stone-400';

    return (
        <header className="fixed top-6 left-6 right-6 z-40 flex items-center justify-between pointer-events-none">
            <div className={`flex items-center gap-5 px-5 h-16 rounded-[1.25rem] ${bg} pointer-events-auto`}>
                {/* Logo Section */}
                <div className="flex items-center gap-3 pr-5 border-r border-stone-100/50">
                    <div className="w-9 h-9 rounded-xl bg-[#92400e] flex items-center justify-center text-white font-black text-sm shadow-lg shadow-orange-950/20">
                        B
                    </div>
                    <div className="hidden lg:block">
                        <h1 className={`text-[11px] font-black leading-tight ${textBase} uppercase tracking-[0.15em]`}>Architectural</h1>
                        <p className={`text-[9px] font-bold uppercase tracking-widest ${textMuted}`}>Studio Systems</p>
                    </div>
                </div>

                {/* Building Registry */}
                <div className="flex gap-2 items-center">
                    {buildings.map(b => (
                        <button
                            key={b._id}
                            onClick={() => selectBuilding(b)}
                            className={`px-4 py-2 rounded-xl text-[11px] font-black transition-all duration-300 ${selectedBuilding?._id === b._id
                                ? 'bg-stone-900 text-white shadow-xl translate-y-[-1px]'
                                : 'text-stone-500 hover:bg-stone-50 hover:text-stone-900'
                                }`}
                        >
                            {b.name}
                        </button>
                    ))}

                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileUpload}
                        accept=".glb,.gltf"
                        className="hidden"
                    />

                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className={`px-4 py-2 rounded-xl text-[11px] font-black transition-all duration-300 flex items-center gap-2 border border-dashed ${customModelUrl
                            ? 'bg-stone-900 text-white border-stone-900 shadow-xl translate-y-[-1px]'
                            : 'text-stone-400 border-stone-200 hover:border-stone-900 hover:text-stone-900'}`}
                    >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                        {customModelUrl ? 'MODELS LOADED' : 'IMPORT .GLB'}
                    </button>
                </div>

                <div className="w-px h-8 bg-stone-100/50 mx-1" />

                {/* Vertical Navigation */}
                <div className="flex gap-1.5 items-center">
                    <button
                        onClick={() => setFloor(-1)}
                        className={`px-3 h-9 flex items-center justify-center rounded-xl text-[10px] font-black transition-all duration-300 ${showAllFloors ? 'bg-stone-100 text-stone-900 border border-stone-200/50' : 'text-stone-400 hover:text-stone-900'
                            }`}
                    >
                        EXTERIOR
                    </button>
                    {(selectedBuilding?.floors.map(f => f.level).sort((a, b) => a - b) || [0, 1, 2]).map(level => (
                        <button
                            key={level}
                            onClick={() => setFloor(level)}
                            className={`w-9 h-9 flex items-center justify-center rounded-xl text-xs font-black transition-all duration-300 ${!showAllFloors && currentFloor === level
                                ? 'bg-stone-100 text-stone-900 border border-stone-200/50'
                                : 'text-stone-400 hover:text-stone-900 hover:bg-stone-50'
                                }`}
                        >
                            {selectedBuilding?._id === 'building-4' && level <= 1 ? `P${level}` : `L${level}`}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex gap-4 pointer-events-auto">
                {/* Advanced View Modes */}
                <div className={`flex items-center gap-1.5 px-2 rounded-[1.25rem] ${bg}`}>
                    <button
                        onClick={() => setCameraPosition({ x: 0, y: 35, z: 0 }, { x: 0, y: 0, z: 0 })}
                        className="w-11 h-11 flex items-center justify-center rounded-[0.85rem] text-[10px] font-black text-stone-400 hover:text-stone-900 hover:bg-stone-50 transition-all duration-300"
                        title="Top View"
                    >
                        TOP
                    </button>
                    <button
                        onClick={togglePlanMode}
                        className={`w-11 h-11 flex items-center justify-center rounded-[0.85rem] text-[10px] font-black transition-all duration-300 ${isPlanMode ? 'text-[#92400e] bg-orange-50' : 'text-stone-400 hover:text-stone-900 hover:bg-stone-50'}`}
                        title="2D Plan View"
                    >
                        PLAN
                    </button>
                    <button
                        onClick={() => setCameraPosition({ x: 35, y: 2, z: 0 }, { x: 0, y: 2, z: 0 })}
                        className="w-11 h-11 flex items-center justify-center rounded-[0.85rem] text-[10px] font-black text-stone-400 hover:text-stone-900 hover:bg-stone-50 transition-all duration-300"
                        title="Front View"
                    >
                        FRONT
                    </button>
                    <button
                        onClick={toggleAutoRotate}
                        className={`w-11 h-11 flex items-center justify-center rounded-[0.85rem] transition-all duration-300 ${autoRotate ? 'text-[#92400e] bg-orange-50' : 'text-stone-400 hover:text-stone-900 hover:bg-stone-50'}`}
                        title="360 Auto-Rotate"
                    >
                        <svg className={`w-5 h-5 ${autoRotate ? 'animate-[spin_3s_linear_infinite]' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path d="M4 4v5h5M20 20v-5h-5" />
                            <path d="M20.49 9A9 9 0 0 0 5.64 5.64L4 4m16 16l-1.64-1.64A9 9 0 0 1 3.51 15" />
                        </svg>
                    </button>
                    <button
                        onClick={resetView}
                        className="w-11 h-11 flex items-center justify-center rounded-[0.85rem] text-stone-400 hover:text-stone-900 hover:bg-stone-50 transition-all duration-300"
                        title="Re-Initialize Scene"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                    </button>
                </div>

                <button
                    onClick={toggleAIPanel}
                    className="h-16 px-8 bg-[#92400e] hover:bg-[#b45309] text-white font-black text-[11px] uppercase tracking-[0.2em] rounded-[1.25rem] shadow-2xl shadow-orange-950/30 transition-all duration-300 hover:scale-[1.02] active:scale-95 border border-white/10"
                >
                    AI Recommendation
                </button>
            </div>
        </header>
    );
}
