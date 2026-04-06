import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#f4ecdd",
          deep: "#efe4d0",
        },
        brand: {
          text: "#2b221d",
          soft: "#6d6157",
          stroke: "#d8ccb8",
          white: "#fffaf1",
          pink: "#ff8fc7",
          peach: "#ffb55c",
          yellow: "#ffe16a",
          mint: "#8ddfd1",
        },
      },
    },
  },
  plugins: [],
};

export default config;
