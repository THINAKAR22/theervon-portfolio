import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#07090F",
        surface: "#0F1420",
        "surface-2": "#151C2C",
        cobalt: "#2E6BFF",
        ice: "#7CC4FF",
        amber: "#E89B54",
        frost: "#F3F6FB",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        cobalt: "0 14px 40px -12px rgba(46, 107, 255, 0.55)",
        "card-3d": "0 30px 80px -30px rgba(0, 0, 0, 0.75)",
      },
    },
  },
  plugins: [],
};

export default config;
