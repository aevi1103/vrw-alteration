import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const easeOut = "cubic-bezier(0.2, 0.7, 0.2, 1)";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2.5rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      fontFamily: {
        sans: ['"Bricolage Grotesque Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        ink: "hsl(var(--ink))",
        chalk: "hsl(var(--chalk))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // VRW brand palette
        brand: {
          yellow: "hsl(var(--brand-yellow))",
          teal: "hsl(var(--brand-teal))",
          deep: "hsl(var(--brand-deep))",
          sage: "#627b6b",
          olive: "#818b5a",
          mustard: "#a19b4a",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        // Reveals an element left-to-right, like tape or thread being pulled out.
        unroll: {
          from: { clipPath: "inset(0 100% 0 0)" },
          to: { clipPath: "inset(0 0 0 0)" },
        },
        rise: {
          from: { opacity: "0", transform: "translateY(0.5em)" },
          to: { opacity: "1", transform: "none" },
        },
        "needle-in": {
          from: { opacity: "0", transform: "translate(3rem, -3rem) rotate(-20deg)" },
          to: { opacity: "1", transform: "none" },
        },
        // Needle plunges along its own diagonal into the fabric, pauses, pulls back out.
        sew: {
          "0%, 100%": { transform: "none" },
          "35%, 55%": { transform: "translate(-18px, 12px)" },
        },
        // Dash pattern travels toward the path start (the needle tip). 24 = dash + gap.
        stitch: {
          to: { strokeDashoffset: "24" },
        },
      },
      animation: {
        unroll: `unroll 1.4s ${easeOut} both`,
        rise: `rise 0.8s ${easeOut} both`,
        "needle-in": `needle-in 1.2s ${easeOut} both`,
        sew: "sew 1.8s ease-in-out infinite",
        stitch: "stitch 1.8s linear infinite",
      },
    },
  },
  plugins: [animate],
};

export default config;
