import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14122B",
        muted: "#5D5A78",
        line: "#E4E1F4",
        bg: "#F6F5FD",
        card: "#FFFFFF",
        primary: { DEFAULT: "#4B3AF0", dark: "#2F1FB8", light: "#EEEBFF" },
        malam: "#140A48",
        coral: "#FF6B4A",
        mint: "#0B7A5C",
        amber: "#FFB238",
      },
      fontFamily: { display: ["var(--font-jakarta)", "system-ui", "sans-serif"], body: ["var(--font-jakarta)", "system-ui", "sans-serif"] },
      borderRadius: { xl2: "1.25rem" },
      boxShadow: { soft: "0 22px 50px -14px rgba(20,10,72,0.28)", card: "0 8px 24px -12px rgba(20,10,72,0.18)" },
    },
  },
  plugins: [],
} satisfies Config;
