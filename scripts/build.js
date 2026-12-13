const fs = require('fs');

if (!fs.existsSync('dist')) {
    fs.mkdirSync('dist', { recursive: true });
}

fs.copyFileSync(
    'src/app.js',
    'dist/app.js'
);

console.log('Node.js build completed successfully!');
