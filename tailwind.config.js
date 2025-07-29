/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "node_modules/flowbite-react/lib/esm/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        'green-custom': '#1EA366',
        'orange-custom': '#FF8A27',
        'light-blue': '#bee3f8',
        'light-green': '#c6f6d5',
        'light-yellow': '#faf089',
        'light-pink': '#fbb6ce',
        'light-purple': '#d6bcfa',
        'light-orange': '#fbd38d',
        'light-teal': '#81e6d9',
      },
    },
  },
  plugins: [
    require('flowbite/plugin')({
      charts: true,
    }),
    // ... other plugins
  ],
};
