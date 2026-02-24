import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useViewerStore } from '../stores/viewerStore';
import type { AIRecommendation, RecommendationInput } from '../types';
import { sampleBuildings } from '../data/buildings';

const styles = ['Modern', 'Corporate', 'Luxury', 'Minimalist', 'Traditional'];

function getRecommendations(input: RecommendationInput): AIRecommendation[] {
    const scored = sampleBuildings.map((building) => {
        let score = 0;
        const reasons: string[] = [];

        const budgetDiff = Math.abs(building.metadata.budget - input.budget) / building.metadata.budget;
        if (budgetDiff < 0.2) { score += 40; reasons.push('Excellent budget match'); }
        else if (budgetDiff < 0.5) { score += 25; reasons.push('Good budget range'); }

        if (building.metadata.style === input.style) {
            score += 30; reasons.push('Perfect style match');
        }

        return { building, score, reasons };
    });
    return scored.sort((a, b) => b.score - a.score).slice(0, 3);
}

export default function AIRecommendation() {
    const { showAIPanel, toggleAIPanel, selectBuilding } = useViewerStore();
    const [budget, setBudget] = useState(5000000);
    const [results, setResults] = useState<AIRecommendation[] | null>(null);
    const [style, setStyle] = useState('Modern');

    const handleRecommend = () => {
        setResults(getRecommendations({ budget, rooms: 6, style }));
    };

    return (
        <AnimatePresence>
            {showAIPanel && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm"
                        onClick={toggleAIPanel}
                    />

                    <motion.div
                        initial={{ scale: 0.95, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: 20 }}
                        className="relative w-full max-w-lg bg-white border border-stone-200 rounded-[2.5rem] overflow-hidden shadow-2xl p-10"
                    >
                        <div className="flex justify-between items-start mb-10">
                            <div>
                                <h2 className="text-3xl font-black text-stone-900 tracking-tighter">AI Advisor</h2>
                                <p className="text-stone-400 text-sm mt-1 font-bold">Curating your architectural path.</p>
                            </div>
                            <button onClick={toggleAIPanel} className="p-2 hover:bg-stone-50 rounded-2xl transition-all">
                                <svg className="w-6 h-6 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="space-y-10">
                            <div>
                                <label className="text-[10px] text-stone-400 font-black uppercase tracking-widest block mb-4">Investment Scale</label>
                                <input
                                    type="range" min={1000000} max={20000000} step={500000}
                                    value={budget}
                                    onChange={(e) => setBudget(Number(e.target.value))}
                                    className="w-full h-1.5 bg-stone-100 rounded-full appearance-none cursor-pointer accent-[#92400e]"
                                />
                                <div className="flex justify-between text-xs font-black text-stone-900 mt-4">
                                    <span>₹10L</span>
                                    <span className="text-[#92400e] bg-brand-50 px-3 py-1 rounded-full border border-brand-100">Expected: ₹{(budget / 100000).toFixed(0)} Lakhs</span>
                                    <span>₹2Cr</span>
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] text-stone-400 font-black uppercase tracking-widest block mb-4">Aesthetic Style</label>
                                <div className="flex flex-wrap gap-2">
                                    {styles.map(s => (
                                        <button
                                            key={s}
                                            onClick={() => setStyle(s)}
                                            className={`px-4 py-2 rounded-2xl text-xs font-black border transition-all ${style === s ? 'bg-stone-900 border-stone-900 text-white shadow-lg' : 'bg-white border-stone-200 text-stone-500 hover:border-stone-400'
                                                }`}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={handleRecommend}
                                className="w-full h-16 bg-[#92400e] hover:bg-[#b45309] text-white rounded-3xl font-black tracking-widest uppercase text-xs shadow-xl shadow-orange-950/20 transition-all active:scale-95"
                            >
                                Start Architectural Analysis
                            </button>

                            {results && (
                                <div className="pt-10 mt-10 border-t border-stone-100 space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                                    <div className="text-[10px] text-stone-300 font-black uppercase tracking-widest mb-4">Registry Matches</div>
                                    {results.map((res, i) => (
                                        <button
                                            key={res.building._id}
                                            onClick={() => { selectBuilding(res.building); toggleAIPanel(); }}
                                            className="w-full flex items-center justify-between p-5 bg-stone-50 border border-stone-100 rounded-[1.5rem] hover:bg-white hover:border-[#92400e]/50 hover:shadow-lg transition-all text-left group"
                                        >
                                            <div>
                                                <div className="text-stone-900 font-black text-sm group-hover:text-[#92400e] transition-colors">{res.building.name}</div>
                                                <div className="text-stone-400 text-[10px] uppercase font-bold tracking-wider mt-1">{res.building.metadata.style} • {res.building.floors.length} Levels</div>
                                            </div>
                                            <div className="bg-white w-12 h-12 rounded-2xl flex items-center justify-center border border-stone-100">
                                                <div className="text-[#92400e] font-black text-base">{res.score}%</div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
