/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./**/*.razor",
        "./**/*.cshtml",
        "./**/*.html"
    ], extend: {
        colors: {
            beige: "#F5F0E6",
            ottanio: "#1E6F6B",
            mattone: "#B24A3A",
            senape: "#C9A227",
            verde: "#1E3A34",
        },
        fontFamily: {
            serif: ['"Playfair Display"', "serif"],
            sans: ['Inter', "system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"],
        },
    },
},
    plugins: [],
    };

            

}
