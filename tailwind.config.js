/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        abyss: "#050507",
        obsidian: "#0C0C10",
        bone: "#F2EFE9",
        ash: "#8E8A84",
        rose: {
          DEFAULT: "#E58AA5",
          hover: "#C96E8A",
          tint: "rgba(229, 138, 165, 0.12)",
        },
      },
      fontFamily: {
        display: ["Newsreader", "Georgia", "serif"],
        body: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      borderRadius: {
        xl2: "0.75rem",
      },
    },
  },
  plugins: [],
};
