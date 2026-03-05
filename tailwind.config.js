/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Сканируем все JS, JSX, TS, TSX файлы в папке src
    // Если у вас есть компоненты в других папках, добавьте их сюда
    // например, "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      backgroundColor: {
        achent: "rgb(73, 140, 81)",
        bgDop: "rgb(118, 227, 131)"
      }
    },
  },
  plugins: [],
}
