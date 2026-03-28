import fs from 'fs';
import path from 'path';

const src = path.resolve(process.cwd(), 'dist/index.html');
const dest = path.resolve(process.cwd(), 'app-standalone.html');

if (fs.existsSync(src)) {
  fs.copyFileSync(src, dest);
  console.log('Successfully copied dist/index.html to app-standalone.html');
} else {
  console.error('dist/index.html not found!');
}
