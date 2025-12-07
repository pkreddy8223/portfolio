module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      animation: {
        "slider-scroll": "slider-scroll 15s linear infinite",
      },
      keyframes: {
        "slider-scroll": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(calc(-50% - 24px))" },
        },
      },
    },
  },
  plugins: [],
};
