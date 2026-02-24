/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
                display: ['Inter', 'system-ui', 'sans-serif'],
            },
            colors: {
                brand: {
                    50: '#fdf8f0',
                    100: '#f9edda',
                    200: '#f2d7b0',
                    300: '#e8ba7a',
                    400: '#d99a4a',
                    500: '#c7802e',
                    600: '#b36824',
                    700: '#92501f',
                    800: '#784220',
                    900: '#64381e',
                    950: '#371b0e',
                },
                surface: {
                    0: '#ffffff',
                    50: '#fafaf9',
                    100: '#f5f5f4',
                    150: '#eeeeec',
                    200: '#e7e5e4',
                    300: '#d6d3d1',
                    400: '#a8a29e',
                    500: '#78716c',
                    600: '#57534e',
                    700: '#44403c',
                    800: '#292524',
                    850: '#1c1917',
                    900: '#0c0a09',
                    950: '#060504',
                },
            },
            borderRadius: {
                'lg': '0.625rem',
                'xl': '0.875rem',
                '2xl': '1rem',
            },
            boxShadow: {
                'soft': '0 1px 3px 0 rgba(0,0,0,0.06), 0 1px 2px -1px rgba(0,0,0,0.06)',
                'card': '0 2px 8px -2px rgba(0,0,0,0.1), 0 1px 3px -1px rgba(0,0,0,0.06)',
                'elevated': '0 8px 24px -6px rgba(0,0,0,0.15), 0 2px 8px -2px rgba(0,0,0,0.08)',
                'modal': '0 20px 60px -12px rgba(0,0,0,0.25), 0 8px 20px -6px rgba(0,0,0,0.15)',
            },
            animation: {
                'fade-in': 'fadeIn 0.2s ease-out',
                'slide-in-right': 'slideInRight 0.3s ease-out',
                'slide-in-up': 'slideInUp 0.3s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideInRight: {
                    '0%': { transform: 'translateX(16px)', opacity: '0' },
                    '100%': { transform: 'translateX(0)', opacity: '1' },
                },
                slideInUp: {
                    '0%': { transform: 'translateY(8px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
            },
        },
    },
    plugins: [],
}
