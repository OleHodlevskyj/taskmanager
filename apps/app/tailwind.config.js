module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
     extend: {
      colors: {
        primary: '#2563eb',      // blue-600
        secondary: '#f39c12',    // orange
        destructive: '#ef4444',  // red-500
        neutral: '#6b7280',      // gray-500
      }
    },
  },
  plugins: [],
}
