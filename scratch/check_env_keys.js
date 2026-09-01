import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config();

console.log('Available ENV keys:');
Object.keys(process.env).filter(k => k.includes('SUPABASE') || k.includes('VITE_')).forEach(k => {
  console.log(k, '=> length:', process.env[k] ? process.env[k].length : 0);
});
