export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Fraunces", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 24px 80px -44px rgba(24, 20, 16, 0.45)",
        glow: "0 0 0 1px rgba(255,255,255,.24), 0 24px 70px -42px rgba(133, 88, 52, .55)",
      },
    },
  },
  plugins: [],
};
