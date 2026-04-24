import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0b4dbb",
        secondary: "#1f7ae0",
        ink: "#0f1f3d",
        lightBlue: "#eaf3ff"
      },
      boxShadow: {
        card: "0 10px 30px rgba(12, 67, 169, 0.08)",
      },
      borderRadius: {
        xl2: "1rem"
      }
    },
  },
  plugins: [],
};

export default config;
