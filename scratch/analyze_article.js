import fs from 'fs';

const article = JSON.parse(fs.readFileSync('scratch/article_to_optimize.json', 'utf-8'));

console.log('Title:', article.title);
console.log('Slug:', article.slug);
console.log('Category:', article.category);
console.log('Meta Title:', article.meta_title);
console.log('Meta Description:', article.meta_description);
console.log('Featured Image:', article.featured_image);
console.log('Featured Image Alt:', article.featured_image_alt);
console.log('Canonical URL:', article.canonical_url);

// Extract clean text and headings from content_html
const html = article.content_html || '';

// Replace base64 images with placeholder so we can inspect the rest of the HTML cleanly
const cleanHtml = html.replace(/src="data:image\/[^;]+;base64,[^"]+"/g, 'src="[BASE64_IMAGE_DATA]"');
fs.writeFileSync('scratch/clean_article_html.html', cleanHtml, 'utf-8');

console.log('Saved clean HTML to scratch/clean_article_html.html');
console.log('Clean HTML length:', cleanHtml.length);
