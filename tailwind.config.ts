import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sapin: {
          DEFAULT: "#004D3C",
          light: "#006B54",
          dark: "#003D30",
        },
        cream: {
          DEFAULT: "#F8F4E3",
          dark: "#EDE9D8",
        },
        "warm-brown": {
          DEFAULT: "#7C5C40",
          light: "#9A7555",
          dark: "#5E4530",
        },
        kraft: {
          DEFAULT: "#C49F7A",
          light: "#D4B494",
          dark: "#A88560",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Outfit", "Inter", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
        button: "8px",
      },
      boxShadow: {
        soft: "0 2px 8px rgba(0, 0, 0, 0.06)",
        card: "0 4px 12px rgba(0, 0, 0, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
