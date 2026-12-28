import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1B1819",
        muted: "#655D5E",
        line: "#EBE4E3",
        bg: "#FAF5F4",
        card: "#FFFFFF",
        primary: { DEFAULT: "#D60F1C", dark: "#A90C17", light: "#FDECEB" },
        malam: "#1B1819",
        coral: "#D60F1C",
        mint: "#0B7A45",
        amber: "#FFB238",
      },
      fontFamily: { display: ["var(--font-poppins)", "system-ui", "sans-serif"], body: ["var(--font-poppins)", "system-ui", "sans-serif"] },
      borderRadius: { xl2: "1.25rem" },
      boxShadow: { soft: "0 18px 44px -20px rgba(60,10,14,0.28)", card: "0 6px 20px -12px rgba(60,10,14,0.16)" },
    },
  },
  plugins: [],
} satisfies Config;
