import type { Config } from "tailwindcss"

const config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)"],
        mono: ["var(--font-geist-mono)"],
      },
      keyframes: {
        slide: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" },
        },
        "dot-bounce": {
          "0%, 80%, 100%": { transform: "translateY(0)" },
          "40%": { transform: "translateY(-4px)" }, // ← increase this for more distance
        },
      },
      animation: {
        slide: "slide 35s linear infinite",
        "dot-bounce": "dot-bounce 0.6s ease-in-out infinite",
      },
    },
  },
} satisfies Config

export default config
