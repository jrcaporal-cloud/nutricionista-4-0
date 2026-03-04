/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: "#000000",
                bgCard: "#0a0a0a",
                fg: "#EBEBEB",
                accent: "#C8FF00",
                dim: "rgba(255,255,255,0.7)",
                dimmer: "rgba(255,255,255,0.45)",
                violet: "#b78bfa",
                blue: "#60a5fa",
                red: "#f87171",
                teal: "#34d399",
            },
            fontFamily: {
                sans: ['"Space Grotesk"', 'sans-serif'],
                serif: ['"Playfair Display"', 'serif'],
            },
        },
    },
    plugins: [],
}
