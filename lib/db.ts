import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DB_PATH, 'applicants.json');

// Ensure directory exists
if (!fs.existsSync(DB_PATH)) {
    fs.mkdirSync(DB_PATH);
}

// Ensure file exists
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify([]));
}

export const db = {
    read: () => {
        try {
            const data = fs.readFileSync(DB_FILE, 'utf-8');
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    },
    write: (data: any[]) => {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    },
    addApplicant: (applicant: any) => {
        const all = db.read();
        const newApplicant = { ...applicant, id: Math.random().toString(36).substr(2, 9), createdAt: new Date().toISOString(), status: 'NEW' };
        all.push(newApplicant);
        db.write(all);
        return newApplicant;
    }
};
