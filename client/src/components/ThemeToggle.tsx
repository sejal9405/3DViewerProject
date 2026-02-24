import { useViewerStore } from '../stores/viewerStore';

export default function ThemeToggle() {
    const { isDayMode } = useViewerStore();
    const toggleTheme = useViewerStore((s) => s.toggleTheme);

    return (
        <button
            onClick={toggleTheme}
            className={`fixed bottom-6 left-6 z-40 w-14 h-14 rounded-2xl
                flex items-center justify-center border transition-all duration-300 shadow-xl
                ${isDayMode
                    ? 'bg-stone-900 text-white'
                    : 'bg-white text-stone-900 border-stone-200'}`}
            title={isDayMode ? 'Switch to Night View' : 'Switch to Day View'}
        >
            {isDayMode ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
            ) : (
                <svg className="w-6 h-6 text-[#92400e]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <circle cx="12" cy="12" r="5" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
            )}
        </button>
    );
}
