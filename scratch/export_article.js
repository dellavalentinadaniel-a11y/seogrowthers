import { supabase } from './supabaseClient.js';
import fs from 'fs';

async function main() {
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('id', 'c68766cf-1618-4190-85a1-b9c0a362f489')
    .single();

  if (error) {
    console.error('Error fetching article:', error);
    return;
  }

  fs.writeFileSync('scratch/article_to_optimize.json', JSON.stringify(data, null, 2), 'utf-8');
  console.log('Saved article to scratch/article_to_optimize.json');
}

main();
