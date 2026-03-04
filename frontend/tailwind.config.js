/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Space Grotesk"', 'sans-serif'],
            },
            colors: {
                'agency-purple': '#6D28D9',
                'agency-black': '#0f0f0f',
                'agency-offwhite': '#fdfbf7',
            },
            spacing: {
                '128': '32rem',
            },
            cursor: {
                'none': 'none',
            }
        },
    },
    plugins: [],
}
