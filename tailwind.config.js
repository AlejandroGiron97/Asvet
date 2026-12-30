/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  darkMode: 'class',
  theme: {
    extend: {
      // Paleta única, tomada del logo (teal + naranja). No usar hex sueltos en las plantillas.
      colors: {
        marca: {
          DEFAULT: '#459AAA',
          texto: '#2A7282',    // texto y botones sobre fondo claro
          claro: '#7CC4D1',    // texto sobre fondo oscuro
          suave: '#E8F4F6',
          oscuro: '#12343B',
          profundo: '#0D272D',
        },
        acento: {
          DEFAULT: '#F0983C',  // siempre con texto marca-oscuro encima
          hover: '#E58A28',
          texto: '#A8540A',
          claro: '#F7B56B',
          suave: '#FEF3E6',
        },
        whatsapp: { DEFAULT: '#0F7A6D', hover: '#0B6358' },
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        fadeInUp: { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: {
        fadeIn: 'fadeIn .25s ease-out',
        fadeInUp: 'fadeInUp .35s ease-out',
      },
    },
  },
  plugins: [],
};
