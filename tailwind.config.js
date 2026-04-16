/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        canvas: "#F5FAF7",
        ink: "#182022",
        muted: "#4A5A55",
        brand: {
          50: "#E6FFF0",
          100: "#D1FAE5",
          200: "#B9F8D0",
          300: "#86EFAC",
          500: "#22C55E",
          700: "#067647",
          800: "#065F46",
          900: "#064E3B"
        }
      },
      borderRadius: {
        "4xl": "32px",
        "5xl": "40px"
      },
      boxShadow: {
        soft: "0px 16px 48px rgba(6, 78, 59, 0.12)"
      },
      fontFamily: {
        sans: ["System"]
      },
      fontWeight: {
        medium: "500",
        semibold: "575",
        bold: "640",
        extrabold: "700",
        black: "760"
      }
    }
  },
  plugins: []
};
