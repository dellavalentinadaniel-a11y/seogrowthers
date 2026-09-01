import { supabase } from './supabaseClient.js';

async function verify() {
  console.log('Verifying client-side query...');
  const slug = 'plan-de-accion-como-aparecer-primero-en-google-y-vender-mas-en-argentina';

  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (error) {
    console.error('Error querying article:', error);
    return;
  }

  if (!data) {
    console.error('Article not found!');
    return;
  }

  console.log('Verification SUCCESS!');
  console.log('ID:', data.id);
  console.log('Title:', data.title);
  console.log('Slug:', data.slug);
  console.log('Category:', data.category);
  console.log('Section:', data.section);
  console.log('Status:', data.status);
  console.log('Meta Title:', data.meta_title);
  console.log('Meta Description:', data.meta_description);
  console.log('Canonical URL:', data.canonical_url);
  console.log('Featured Image Alt:', data.featured_image_alt);
  console.log('Reading Time:', data.reading_time);
  console.log('Content HTML Length:', data.content_html.length);
}

verify();
