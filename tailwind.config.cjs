/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: "class",
    content: [
        "./index.html",
        "./src/**/*.{ts,tsx,js,jsx}",
    ],
    theme: {
        extend: {
            colors: {
                // keeping user's potential customizations if any, but resetting to default extend for now as requested
            }
        },
    },
    plugins: [],
};
