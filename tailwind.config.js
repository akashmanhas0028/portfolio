/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: "#0a0a0a",
                bg2: "#111111",
                bg3: "#181818",
                border: "#222222",
                accent: "#ff6b35",
                accent2: "#ffb347",
                text: "#f0ece4",
                muted: "#777060",
            },
            fontFamily: {
                mono: "'DM Mono', monospace",
                sans: "'Syne', sans-serif",
                serif: "'Instrument Serif', serif",
            },
            fontSize: {
                xs: "0.72rem",
                sm: "0.78rem",
                base: "0.85rem",
                lg: "0.88rem",
                xl: "1rem",
                "2xl": "1.15rem",
                "3xl": "1.5rem",
                "4xl": "2.2rem",
                "5xl": "4rem",
                "6xl": "7rem",
            },
            animation: {
                fadeUp: "fadeUp 0.7s ease-out forwards",
                pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                marquee: "marquee 20s linear infinite",
                float: "float 3s ease-in-out infinite",
                glow: "glow 2s ease-in-out infinite",
            },
            keyframes: {
                fadeUp: {
                    from: {
                        opacity: "0",
                        transform: "translateY(24px)",
                    },
                    to: {
                        opacity: "1",
                        transform: "translateY(0)",
                    },
                },
                pulse: {
                    "0%, 100%": { opacity: "1" },
                    "50%": { opacity: "0.4" },
                },
                marquee: {
                    from: { transform: "translateX(0)" },
                    to: { transform: "translateX(-50%)" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-20px)" },
                },
                glow: {
                    "0%, 100%": { boxShadow: "0 0 5px rgba(255, 107, 53, 0.3)" },
                    "50%": { boxShadow: "0 0 20px rgba(255, 107, 53, 0.6)" },
                },
            },
            backgroundImage: {
                noise: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
            },
        },
    },
    plugins: [],
}
