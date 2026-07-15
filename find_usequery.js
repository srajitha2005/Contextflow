const fs = require('fs');
const path = require('path');

const files = [
    'src/layouts/AppLayout.tsx',
    'src/pages/Analytics.tsx',
    'src/pages/CaseDetails.tsx',
    'src/pages/Cases.tsx',
    'src/pages/Dashboard.tsx',
    'src/pages/Notifications.tsx',
    'src/pages/Organizations.tsx',
    'src/pages/Projects.tsx',
    'src/pages/Reports.tsx',
    'src/pages/Search.tsx',
    'src/pages/Settings.tsx',
    'src/pages/Teams.tsx',
    'src/pages/Users.tsx'
];

const basePath = 'D:/Contextflow-AI/contextflow-frontend';

files.forEach(file => {
    const filePath = path.join(basePath, file);
    if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, 'utf8');
        // split by useQuery
        const parts = content.split('useQuery({');
        for (let i = 1; i < parts.length; i++) {
            const part = parts[i];
            const block = part.substring(0, part.indexOf('})'));
            if (!block.includes('queryFn')) {
                console.log(`\nMISSING queryFn in ${file}:\n` + block.trim());
            }
        }
    }
});
