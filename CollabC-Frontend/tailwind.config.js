import flowbiteReact from "flowbite-react/plugin/tailwindcss";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    ".flowbite-react\\class-list.json",
    "node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}",

  ],
  theme: {
    extend: {
      colors: {
        'ccnav': '#1a1a1a',
        'ccbg' : '#0A0A09',
        'cctxt1': '#9F9F9F',
        'color3': '#383838',
        'Homebg': '#121212',
      },
    },
  },
  plugins: [flowbiteReact],
}