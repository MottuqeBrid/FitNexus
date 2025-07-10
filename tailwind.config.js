/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // class-based toggle
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Define your custom colors here for both light and dark modes
        primary: {
          light: "#160b4c",
          dark: "#8b5cf6",
        },
        secondary: {
          light: "#dddbff",
          dark: "#020024",
        },
        accent: {
          light: "#54ff3d",
          dark: "#17c200",
        },
        base100: {
          light: "#fbfbfe",
          dark: "#010104",
        },
        text: {
          light: "#040316",
          dark: "#eae9fc",
        },
      },
    },
  },
  plugins: [],
};
