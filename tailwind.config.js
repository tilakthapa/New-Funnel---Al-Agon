/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: '#000000',
        red: '#ae0c00',
        lightred: '#ECE8E5',
        gray: '#EEE2DE',
        grey: '#555555',
        pink: '#ff9999',
        greywhite: "#dcdcdc",
      }
    },
    fontFamily: {
      poppin: ["Poppins", "serif"],
      body: ["Anybody", "serif"],
    },

    screens: {
      "2xl": { max: "1440px" },
      // => @media (max-width: 1535px) { ... }

      xl: { max: "1280px" },
      // => @media (max-width: 1279px) { ... }

      lg: { max: "1060px" },
      // => @media (max-width: 1023px) { ... }

      md: { max: "768px" },
      // => @media (max-width: 767px) { ... }

      sm: { max: "620px" },
      // => @media (max-width: 639px) { ... }

      ss: { max: "480px" },
      // => @media (max-width: 479px) { ... }

      ms: { max: "375px" },
      // => @media (max-width: 479px) { ... }

      xs: { max: "320px" },
      // => @media (max-width: 320px) { ... } 
    }
  },
  plugins: [],
}
