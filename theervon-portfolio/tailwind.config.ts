import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#040D1F",
        navy: "#061329",
        "navy-soft": "#0B1D3B",
        surface: "#0F1B33",
        "surface-2": "#152544",
        cobalt: "#1A73F8",
        skybrand: "#2D8BFF",
        ice: "#63B3FF",
        mint: "#4ADE80",
        amber: "#E89B54",
        frost: "#F3F6FB",
        mist: "#F2F7FD",
        ink: "#0B1A33",
        line: "#DCE6F3",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        cobalt: "0 14px 36px -10px rgba(26, 115, 248, 0.55)",
        "card-3d": "0 28px 70px -28px rgba(4, 13, 31, 0.65)",
        "soft-light": "0 18px 45px -20px rgba(11, 26, 51, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
