export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        ink: "rgb(var(--ink) / <alpha-value>)",
        bone: "rgb(var(--bone) / <alpha-value>)",
        mist: "rgb(var(--mist) / <alpha-value>)",
        acid: "rgb(var(--acid) / <alpha-value>)",
      },
      fontFamily: {
        sans: [
          '"IBM Plex Sans"',
          '"IBM Plex Sans JP"',
          '"IBM Plex Sans KR"',
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        display: [
          '"IBM Plex Serif"',
          '"IBM Plex Sans JP"',
          '"IBM Plex Sans KR"',
          "ui-serif",
          "serif",
        ],
      },
      boxShadow: {
        poster: "0 14px 60px rgb(0 0 0 / 0.25)",
        stroke: "0 0 0 1px rgb(var(--ink) / 0.14)",
      },
    },
  },
  plugins: [],
};
