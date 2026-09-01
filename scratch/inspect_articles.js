import { supabase } from './supabaseClient.js';

async function main() {
  console.log('Fetching articles matching slugs...');
  const { data, error } = await supabase
    .from('articles')
    .select('id, slug, title, category, section, status');

  if (error) {
    console.error('Error fetching articles:', error);
    return;
  }

  console.log('Found articles:', data.length);
  console.log(JSON.stringify(data, null, 2));
}

main();
