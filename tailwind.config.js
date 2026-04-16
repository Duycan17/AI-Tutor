/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    fontSize: {
      xs: ["11px", { lineHeight: "15px" }],
      sm: ["13px", { lineHeight: "18px" }],
      base: ["15px", { lineHeight: "22px" }],
      lg: ["17px", { lineHeight: "25px" }],
      xl: ["19px", { lineHeight: "28px" }],
      "2xl": ["22px", { lineHeight: "30px" }],
      "3xl": ["28px", { lineHeight: "36px" }],
      "4xl": ["34px", { lineHeight: "42px" }],
      "5xl": ["42px", { lineHeight: "50px" }],
      "6xl": ["50px", { lineHeight: "58px" }],
      "7xl": ["58px", { lineHeight: "66px" }],
      "8xl": ["66px", { lineHeight: "74px" }],
      "9xl": ["76px", { lineHeight: "84px" }]
    },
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
        sans: ["Manrope_500Medium"]
      },
      fontWeight: {
        medium: "500",
        semibold: "600",
        bold: "700",
        extrabold: "800",
        black: "800"
      }
    }
  },
  plugins: []
};
