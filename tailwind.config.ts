import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': {
          DEFAULT: '#3D482F', // Deep Olive Green
          dark: '#303825',     // Darker shade for hovers
        },
        'secondary': '#F9FAFB', // Crisp light gray
        'light': '#FFFFFF',     // Pure white
        'base': '#1F2937',      // Dark charcoal text
        'muted': '#6B7280',   // Lighter gray for subtext
      }
    },
  },
  plugins: [],
};
export default config;