import { supabase } from './supabaseClient.js';

async function checkRelations() {
  const ids = [
    'cbb04dad-b428-466c-b406-e0fd7eea7e2e',
    '2080e1fa-d531-481f-b208-dfb1eae67cce',
    'c68766cf-1618-4190-85a1-b9c0a362f489'
  ];

  console.log('Checking article relations for:', ids);

  // Check comments
  const { data: comments, error: cErr } = await supabase
    .from('article_comments')
    .select('id, article_id')
    .in('article_id', ids);
  console.log('Comments:', comments, cErr);

  // Check likes
  const { data: likes, error: lErr } = await supabase
    .from('article_likes')
    .select('id, article_id')
    .in('article_id', ids);
  console.log('Likes:', likes, lErr);
}

checkRelations();
