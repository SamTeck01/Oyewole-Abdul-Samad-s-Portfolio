/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        dark: "#0C0D09",
        accent: "#CDD74E", // sleeve green
        paper: "#EDEFE2", // pale sage cloth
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
        outfit: ["Melodrama", "Georgia", "serif"],
        inter: ["General Sans", "Arial", "sans-serif"],
      },
      fontWeight: {
        black: "700",
        extrabold: "600",
        bold: "600",
        semibold: "600",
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
