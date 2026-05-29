import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        void: "#05060d",
        graphite: "#10141f",
        plasma: "#9d4edd",
        ion: "#23d5ff",
        mint: "#2fffc5",
        signal: "#ff3df2"
      },
      boxShadow: {
        neon: "0 0 32px rgba(35, 213, 255, 0.26)",
        magenta: "0 0 30px rgba(255, 61, 242, 0.2)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui"]
      },
      backgroundImage: {
        mesh: "radial-gradient(circle at 15% 20%, rgba(35, 213, 255, 0.18), transparent 30%), radial-gradient(circle at 80% 5%, rgba(157, 78, 221, 0.22), transparent 32%), radial-gradient(circle at 70% 80%, rgba(47, 255, 197, 0.12), transparent 28%)"
      }
    }
  },
  plugins: []
};

export default config;
