import { db } from '../config/database';
import fs from 'fs';
import path from 'path';

const dbPath = path.join(__dirname, '../../database.sqlite');

console.log('🗑️  Resetting database...');

// Close database connection
db.close();

// Delete database file
if (fs.existsSync(dbPath)) {
  fs.unlinkSync(dbPath);
  console.log('✅ Database file deleted');
}

console.log('✅ Database reset complete');
console.log('💡 Run "yarn seed" to recreate the database with sample data');

process.exit(0);
