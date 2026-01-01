const fs = require('fs');
const path = require('path');

const envPath = path.join(process.cwd(), '.env');
const content = 'DATABASE_URL="file:./dev.db"';

try {
    fs.writeFileSync(envPath, content, { encoding: 'utf8' });
    console.log('Successfully wrote .env file');
} catch (error) {
    console.error('Error writing .env file:', error);
    process.exit(1);
}
