import fs from 'node:fs';
import path from 'node:path';

export default {
  async fetch(request, env, ctx) {
    // Read public/index.html
    const html = fs.readFileSync(path.join(process.cwd(), 'public', 'index.html'), 'utf8');
    return new Response(html, {
      headers: {
        'Content-Type': 'text/html; charset=UTF-8',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  },
};
