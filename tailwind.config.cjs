/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,vue,html}",
    ],
    theme: {
    extend: {
        colors: {
        darkblue: '#1E232C',
        lightgray: '#F7F8F9',
        aqua: '#35C2C1',
        },
        fontFamily: {
        urbanist: ['Urbanist', 'sans-serif'],
        poppins: ['Poppins'],
        },
    },
    },
    plugins: [],
}
