import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        archive: "#030303",
        primary: "#F2F0EA",
        secondary: "#A5A39D",
        muted: "#5F5D58",
        line: "rgba(255,255,255,0.14)",
        placeholder: "rgba(255,255,255,0.03)",
        accent: "#586252",
      },
    },
  },
  plugins: [],
} satisfies Config;
