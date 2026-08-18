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
        cream: "#F5E6C8",
        "cream-light": "#FBF4E4",
        burgundy: "#5A0A0A",
        "burgundy-dark": "#3A0606",
        gold: "#D4A830",
        "gold-light": "#E8C66A",
        background: "#F5E6C8",
        foreground: "#5A0A0A",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-lato)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
