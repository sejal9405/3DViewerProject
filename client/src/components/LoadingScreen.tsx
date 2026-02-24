import { motion, AnimatePresence } from 'framer-motion';
import { useViewerStore } from '../stores/viewerStore';

export default function LoadingScreen() {
    const { isLoading, loadingProgress, error, isDayMode } = useViewerStore();

    const bg = isDayMode ? 'bg-surface-50' : 'bg-brand-50';
    const textPrimary = isDayMode ? 'text-surface-900' : 'text-surface-900';
    const textSecondary = isDayMode ? 'text-surface-500' : 'text-surface-600';
    const progressBg = isDayMode ? 'bg-surface-200' : 'bg-brand-200';

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className={`fixed inset-0 z-[100] flex flex-col items-center justify-center ${bg}`}
                >
                    <div className="flex flex-col items-center">
                        {/* Minimal animated icon */}
                        <motion.div
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                            className="mb-8"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
                                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path d="M3 21V7l6-3v17M9 4l6 3v14M15 7l6-3v17" />
                                </svg>
                            </div>
                        </motion.div>

                        {/* Title */}
                        <h1 className={`text-xl font-bold tracking-tight ${textPrimary} mb-1`}>Building Viewer</h1>
                        <p className={`text-xs font-medium uppercase tracking-[0.2em] ${textSecondary} mb-10 opacity-70`}>
                            Bridging Vision & Reality
                        </p>

                        {/* Progress Container */}
                        <div className="flex flex-col items-center w-full max-w-[200px]">
                            <div className={`w-full h-1.5 ${progressBg} rounded-full overflow-hidden`}>
                                <motion.div
                                    className="h-full bg-brand-600 rounded-full"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${loadingProgress}%` }}
                                    transition={{ duration: 0.3, ease: 'easeOut' }}
                                />
                            </div>

                            <p className={`text-[12px] ${textPrimary} mt-4 font-mono font-bold tabular-nums`}>
                                {loadingProgress}%
                            </p>
                        </div>

                        {error && (
                            <div className="mt-8 px-5 py-3 bg-red-50 border border-red-100 rounded-xl max-w-xs text-center">
                                <p className="text-xs font-medium text-red-600 leading-relaxed">{error}</p>
                            </div>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
