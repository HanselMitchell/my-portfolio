const path = require('path');
module.exports = {
    content: [path.join(__dirname, '../index.html')],
    theme: {
        extend: {
            colors: {
                ink: { 950: '#05080f', 900: '#070b14', 850: '#0b111d' },
                accent: { 100: '#e3f5ff', 200: '#c6eaff', 300: '#a6dfff', 400: '#6cc7f2', 500: '#33a9dd', 600: '#0d78a8' }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Anton', 'Impact', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
            }
        }
    }
};
