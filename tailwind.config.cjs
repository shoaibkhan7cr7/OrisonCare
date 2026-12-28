module.exports = {
  content: ["./index.html", "./src/app.jsx"],
  theme: {
    extend: {
      colors: {
        ink:'#050505', panel:'#101418', card:'#101418',
        accent:'#00D6FF', cyanBright:'#00BFF3',
        soft:'#EAFBFF', muted:'#C7D0D5', faint:'#8A969D'
      },
      fontFamily: {
        sans: ['Manrope','ui-sans-serif','system-ui','sans-serif'],
        serif: ['"Instrument Serif"','Georgia','serif'],
        display: ['"Inter Tight"','Manrope','ui-sans-serif','sans-serif']
      }
    }
  }
};
