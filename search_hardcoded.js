const fs = require('fs');
const path = require('path');

function searchDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory() && file !== 'node_modules' && file !== 'dist') {
            searchDir(fullPath);
        } else if (stat.isFile() && (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx'))) {
            const content = fs.readFileSync(fullPath, 'utf8');
            if (content.includes('Resolve Case') || content.includes('api/cases/3')) {
                console.log('FOUND IN:', fullPath);
            }
        }
    }
}

searchDir('D:/Contextflow-AI/contextflow-frontend/src');
