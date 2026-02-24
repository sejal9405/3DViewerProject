import { motion, AnimatePresence } from 'framer-motion';
import { useViewerStore } from '../stores/viewerStore';

export default function InfoPanel() {
    const { selectedPart, showInfoPanel, selectedBuilding, customModelUrl } = useViewerStore();
    const toggleInfoPanel = useViewerStore((s) => s.toggleInfoPanel);

    if (!showInfoPanel) return (
        <button
            onClick={toggleInfoPanel}
            className="fixed bottom-6 right-6 w-14 h-14 flex items-center justify-center bg-white border border-stone-200 rounded-2xl text-stone-900 hover:bg-stone-50 hover:scale-105 transition-all shadow-xl z-40 active:scale-95"
        >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        </button>
    );

    return (
        <AnimatePresence>
            <motion.aside
                initial={{ x: 380, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 380, opacity: 0 }}
                className="fixed right-6 top-24 bottom-6 w-[340px] z-40 bg-white/95 backdrop-blur-xl border border-stone-200/50 rounded-[2rem] shadow-2xl p-7 overflow-y-auto"
            >
                <div className="flex justify-between items-start mb-8">
                    <div>
                        <h2 className="text-xl font-black text-stone-900 tracking-tight leading-tight">
                            {selectedPart ? selectedPart.name : (customModelUrl ? 'Custom Model' : selectedBuilding?.name || 'Building Overview')}
                        </h2>
                        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.2em]">Architectural Audit</span>
                    </div>
                    <button onClick={toggleInfoPanel} className="p-2.5 hover:bg-stone-100 rounded-xl transition-colors active:scale-90">
                        <svg className="w-5 h-5 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {selectedPart ? (
                    <div className="space-y-8">
                        <div className="flex flex-wrap gap-2">
                            {selectedPart.details.roomType && (
                                <span className="bg-[#92400e]/10 text-[#92400e] text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-wider border border-[#92400e]/20">
                                    {selectedPart.details.roomType}
                                </span>
                            )}
                            <span className="bg-stone-100 text-stone-600 text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-wider">
                                {selectedPart.floorName}
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-stone-50/50 p-5 rounded-[1.5rem] border border-stone-100">
                                <div className="text-[9px] text-stone-400 font-bold uppercase mb-1.5 tracking-wider">Gross Area</div>
                                <div className="text-lg font-black text-stone-900">{selectedPart.details.area || '---'} <span className="text-[10px] text-stone-300">SQ.FT</span></div>
                            </div>
                            <div className="bg-stone-50/50 p-5 rounded-[1.5rem] border border-stone-100">
                                <div className="text-[9px] text-stone-400 font-bold uppercase mb-1.5 tracking-wider">Occupancy</div>
                                <div className="text-lg font-black text-stone-900">{selectedPart.details.capacity || '---'} <span className="text-[10px] text-stone-300">USER</span></div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h4 className="text-[10px] text-stone-300 font-black uppercase tracking-[0.2em] pl-1">Materials Specification</h4>
                            <div className="flex flex-wrap gap-2">
                                {(selectedPart.details.materials && selectedPart.details.materials.length > 0) ? (
                                    selectedPart.details.materials.map(m => (
                                        <span key={m} className="text-[11px] font-bold text-stone-600 bg-white px-4 py-2 rounded-2xl border border-stone-100 shadow-sm">{m}</span>
                                    ))
                                ) : (
                                    <span className="text-[11px] text-stone-400 italic">No material data found in model hierarchy.</span>
                                )}
                            </div>
                        </div>

                        {selectedPart.details.features && selectedPart.details.features.length > 0 && (
                            <div className="space-y-4">
                                <h4 className="text-[10px] text-stone-300 font-black uppercase tracking-[0.2em] pl-1">Project Features</h4>
                                <div className="space-y-2.5">
                                    {selectedPart.details.features.map(f => (
                                        <div key={f} className="flex items-center gap-4 p-4 bg-stone-50/50 rounded-2xl border border-stone-100">
                                            <div className="w-2 h-2 rounded-full bg-[#92400e]" />
                                            <span className="text-sm font-bold text-stone-700">{f}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ) : selectedBuilding ? (
                    <div className="space-y-8">
                        <div className="bg-[#92400e] p-6 rounded-[2rem] text-white shadow-xl shadow-orange-950/20">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60 mb-3">Project Summary</h3>
                            <p className="text-sm font-bold leading-relaxed">{selectedBuilding.description}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-stone-50 p-5 rounded-2xl">
                                <span className="block text-[9px] font-black text-stone-400 uppercase tracking-widest mb-1">Architect</span>
                                <span className="text-sm font-black text-stone-900">{selectedBuilding.metadata.architect}</span>
                            </div>
                            <div className="bg-stone-50 p-5 rounded-2xl">
                                <span className="block text-[9px] font-black text-stone-400 uppercase tracking-widest mb-1">Built Year</span>
                                <span className="text-sm font-black text-stone-900">{selectedBuilding.metadata.builtYear}</span>
                            </div>
                        </div>

                        <div className="space-y-4 pt-4 border-t border-stone-100">
                            <h4 className="text-[10px] text-stone-400 font-black uppercase tracking-[0.2em]">Building Amenities</h4>
                            <div className="grid grid-cols-1 gap-2.5">
                                {selectedBuilding.features.map(f => (
                                    <div key={f} className="flex items-center gap-3 px-4 py-3 bg-stone-50/50 rounded-xl border border-stone-100/50">
                                        <svg className="w-3.5 h-3.5 text-[#92400e]" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        <span className="text-xs font-bold text-stone-600">{f}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="py-24 text-center space-y-6">
                        <div className="w-20 h-20 bg-stone-50 rounded-full flex items-center justify-center mx-auto text-stone-200 relative animate-pulse">
                            <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                            </svg>
                            <div className="absolute -top-1 -right-1 w-7 h-7 bg-[#92400e] rounded-xl rotate-12 flex items-center justify-center text-white text-[11px] font-black shadow-lg">?</div>
                        </div>
                        <div className="space-y-3 px-8">
                            <p className="text-sm font-black text-stone-900 uppercase tracking-tight">Interactive Mode Active</p>
                            <p className="text-[12px] font-bold text-stone-400 leading-relaxed uppercase tracking-wider">Select a node from the viewport to begin structural analysis.</p>
                        </div>
                    </div>
                )}
            </motion.aside>
        </AnimatePresence>
    );
}
