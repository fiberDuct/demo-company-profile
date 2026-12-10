const fs = require('fs');
const path = require('path');

const mappings = [
  // Settings EN
  { collection: 'settings_en', collectionLabel: 'Settings (English)', file: 'home', fileLabel: 'Home Page', filePath: 'src/content/settings/en/home.json' },
  { collection: 'settings_en', collectionLabel: 'Settings (English)', file: 'site', fileLabel: 'Header & Footer', filePath: 'src/content/settings/en/site.json' },
  { collection: 'settings_en', collectionLabel: 'Settings (English)', file: 'about', fileLabel: 'About Page', filePath: 'src/content/settings/en/about.json' },
  { collection: 'settings_en', collectionLabel: 'Settings (English)', file: 'ppo', fileLabel: 'PPO Page', filePath: 'src/content/settings/en/ppo.json' },
  { collection: 'settings_en', collectionLabel: 'Settings (English)', file: 'pc_abs', fileLabel: 'PC-ABS Page', filePath: 'src/content/settings/en/pc-abs.json' },
  { collection: 'settings_en', collectionLabel: 'Settings (English)', file: 'blog_page', fileLabel: 'Blog Page', filePath: 'src/content/settings/en/blog.json' },
  { collection: 'settings_en', collectionLabel: 'Settings (English)', file: 'contact_page', fileLabel: 'Contact Page', filePath: 'src/content/settings/en/contact.json' },
  { collection: 'settings_en', collectionLabel: 'Settings (English)', file: 'privacy', fileLabel: 'Privacy Policy', filePath: 'src/content/settings/en/privacy.json' },
  { collection: 'settings_en', collectionLabel: 'Settings (English)', file: 'terms', fileLabel: 'Terms & Conditions', filePath: 'src/content/settings/en/terms.json' },

  // Settings ID
  { collection: 'settings_id', collectionLabel: 'Settings (Bahasa Indonesia)', file: 'home_id', fileLabel: 'Halaman Beranda', filePath: 'src/content/settings/id/home.json' },
  { collection: 'settings_id', collectionLabel: 'Settings (Bahasa Indonesia)', file: 'site_id', fileLabel: 'Header & Footer', filePath: 'src/content/settings/id/site.json' },
  { collection: 'settings_id', collectionLabel: 'Settings (Bahasa Indonesia)', file: 'about_id', fileLabel: 'Halaman Tentang Kami', filePath: 'src/content/settings/id/about.json' },
  { collection: 'settings_id', collectionLabel: 'Settings (Bahasa Indonesia)', file: 'ppo_id', fileLabel: 'Halaman PPO', filePath: 'src/content/settings/id/ppo.json' },
  { collection: 'settings_id', collectionLabel: 'Settings (Bahasa Indonesia)', file: 'pc_abs_id', fileLabel: 'Halaman PC-ABS', filePath: 'src/content/settings/id/pc-abs.json' },
  { collection: 'settings_id', collectionLabel: 'Settings (Bahasa Indonesia)', file: 'blog_page_id', fileLabel: 'Halaman Blog', filePath: 'src/content/settings/id/blog.json' },
  { collection: 'settings_id', collectionLabel: 'Settings (Bahasa Indonesia)', file: 'contact_page_id', fileLabel: 'Halaman Kontak', filePath: 'src/content/settings/id/contact.json' },
  { collection: 'settings_id', collectionLabel: 'Settings (Bahasa Indonesia)', file: 'privacy_id', fileLabel: 'Kebijakan Privasi', filePath: 'src/content/settings/id/privacy.json' },
  { collection: 'settings_id', collectionLabel: 'Settings (Bahasa Indonesia)', file: 'terms_id', fileLabel: 'Syarat & Ketentuan', filePath: 'src/content/settings/id/terms.json' },

  // Settings KO
  { collection: 'settings_ko', collectionLabel: 'Settings (한국어)', file: 'home_ko', fileLabel: '홈 페이지', filePath: 'src/content/settings/ko/home.json' },
  { collection: 'settings_ko', collectionLabel: 'Settings (한국어)', file: 'site_ko', fileLabel: '헤더 & 푸터', filePath: 'src/content/settings/ko/site.json' },
  { collection: 'settings_ko', collectionLabel: 'Settings (한국어)', file: 'about_ko', fileLabel: '회사 소개', filePath: 'src/content/settings/ko/about.json' },
  { collection: 'settings_ko', collectionLabel: 'Settings (한국어)', file: 'ppo_ko', fileLabel: 'PPO 페이지', filePath: 'src/content/settings/ko/ppo.json' },
  { collection: 'settings_ko', collectionLabel: 'Settings (한국어)', file: 'pc_abs_ko', fileLabel: 'PC-ABS 페이지', filePath: 'src/content/settings/ko/pc-abs.json' },
  { collection: 'settings_ko', collectionLabel: 'Settings (한국어)', file: 'blog_page_ko', fileLabel: '블로그 페이지', filePath: 'src/content/settings/ko/blog.json' },
  { collection: 'settings_ko', collectionLabel: 'Settings (한국어)', file: 'contact_page_ko', fileLabel: '문의 페이지', filePath: 'src/content/settings/ko/contact.json' },
  { collection: 'settings_ko', collectionLabel: 'Settings (한국어)', file: 'privacy_ko', fileLabel: '개인정보처리방침', filePath: 'src/content/settings/ko/privacy.json' },
  { collection: 'settings_ko', collectionLabel: 'Settings (한국어)', file: 'terms_ko', fileLabel: '이용약관', filePath: 'src/content/settings/ko/terms.json' }
];

function flatten(obj, prefix = '') {
  let results = [];
  if (!obj || typeof obj !== 'object') return results;

  for (const [key, value] of Object.entries(obj)) {
    const currentPath = prefix ? `${prefix} > ${key}` : key;
    if (value && typeof value === 'object') {
      if (Array.isArray(value)) {
        value.forEach((item, index) => {
          if (item && typeof item === 'object') {
            results = results.concat(flatten(item, `${currentPath} [${index + 1}]`));
          } else if (item && typeof item === 'string') {
            results.push({
              path: `${currentPath} [${index + 1}]`,
              key,
              value: item.trim()
            });
          }
        });
      } else {
        results = results.concat(flatten(value, currentPath));
      }
    } else if (value && typeof value === 'string' && value.trim()) {
      results.push({
        path: currentPath,
        key,
        value: value.trim()
      });
    }
  }
  return results;
}

const indexData = [];

// 1. Process JSON settings files
mappings.forEach(m => {
  const fullPath = path.resolve(process.cwd(), m.filePath);
  if (!fs.existsSync(fullPath)) return;

  try {
    const content = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
    const items = flatten(content);
    items.forEach(item => {
      indexData.push({
        collection: m.collection,
        collectionLabel: m.collectionLabel,
        file: m.file,
        fileLabel: m.fileLabel,
        url: `#/collections/${m.collection}/entries/${m.file}`,
        path: item.path,
        key: item.key,
        value: item.value
      });
    });
  } catch (err) {
    console.error(`Error reading ${m.filePath}:`, err.message);
  }
});

// 2. Process Markdown blog files
const blogDir = path.resolve(process.cwd(), 'src/content/blog');
if (fs.existsSync(blogDir)) {
  const blogFiles = fs.readdirSync(blogDir).filter(f => f.endsWith('.md'));
  blogFiles.forEach(file => {
    const fullPath = path.join(blogDir, file);
    const content = fs.readFileSync(fullPath, 'utf8');
    const slug = file.replace(/\.md$/, '');

    // Extract frontmatter
    const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (match) {
      const yaml = match[1];
      const titleMatch = yaml.match(/title:\s*["']?(.*?)["']?$/m);
      const descMatch = yaml.match(/description:\s*["']?(.*?)["']?$/m);
      const title = titleMatch ? titleMatch[1] : slug;
      const desc = descMatch ? descMatch[1] : '';

      indexData.push({
        collection: 'blog_posts',
        collectionLabel: 'Blog Articles',
        file: slug,
        fileLabel: title,
        url: `#/collections/blog_posts/entries/${slug}`,
        path: 'frontmatter > title',
        key: 'title',
        value: title
      });

      if (desc) {
        indexData.push({
          collection: 'blog_posts',
          collectionLabel: 'Blog Articles',
          file: slug,
          fileLabel: title,
          url: `#/collections/blog_posts/entries/${slug}`,
          path: 'frontmatter > description',
          key: 'description',
          value: desc
        });
      }
    }
  });
}

// Ensure public/admin exists
const outDir = path.resolve(process.cwd(), 'public/admin');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const outPath = path.join(outDir, 'content-index.json');
fs.writeFileSync(outPath, JSON.stringify(indexData), 'utf8');
console.log(`CMS Search Index generated: ${indexData.length} searchable text entries written to ${outPath}`);
