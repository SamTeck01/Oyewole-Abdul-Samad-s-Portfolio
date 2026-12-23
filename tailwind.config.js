/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        dark: "#13150D",
        accent: "#CDD74E", // sleeve green
        paper: "#F5F5EF", // pale sage cloth
        // Accent dark enough for small text on paper
        moss: "#565E12",
        primary: "#FDFDFD",
        gray: {
          900: "#111111",
          800: "#1A1A1A",
          700: "#222222",
          600: "#333333",
          500: "#666666",
          400: "#999999",
        },
      },
      fontFamily: {
        outfit: ["Zalando Sans SemiExpanded", "Zalando Sans", "Arial", "sans-serif"],
        inter: ["Zalando Sans", "Arial", "sans-serif"],
      },
      fontWeight: {
        black: "500",
        extrabold: "500",
        bold: "500",
        semibold: "500",
        medium: "500",
        regular: "400",
      },
      borderRadius: {
        "3xl": "24px",
        "4xl": "32px",
        "5xl": "48px",
      },
    },
  },
  plugins: [],
};
