import { adminSupabase } from './adminSupabase.js';

async function deleteArticles() {
  const slugsToDelete = [
    'plan-accion-seo-como-aparecer-primero-google-argentina',
    'estrategia-seo-ecommerce-argentina-migracion-tiendanube'
  ];

  console.log('Deleting articles with slugs:', slugsToDelete);

  const { data, error } = await adminSupabase
    .from('articles')
    .delete()
    .in('slug', slugsToDelete)
    .select('id, slug, title');

  if (error) {
    console.error('Error deleting articles:', error);
    return;
  }

  console.log('Successfully deleted articles:', data);
}

deleteArticles();
