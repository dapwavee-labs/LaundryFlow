import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const root = process.cwd();
const outDir = path.join(root, 'release', 'LaundryFlow-Fullstack');

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

// Copy standalone Fullstack app
fs.cpSync(path.join(root, 'apps', 'fullstack'), outDir, {
  recursive: true,
  filter: (src) => !src.includes('node_modules') && !src.includes('/dist') && path.basename(src) !== '.env',
});

// Inline shared packages + supabase migrations + docs
fs.cpSync(path.join(root, 'packages', 'ui', 'src'), path.join(outDir, 'src', 'ui'), { recursive: true });
fs.cpSync(path.join(root, 'packages', 'design-tokens', 'src', 'tokens.css'), path.join(outDir, 'src', 'tokens.css'));
fs.cpSync(path.join(root, 'packages', 'shared-types', 'src', 'index.ts'), path.join(outDir, 'src', 'types.ts'));
fs.cpSync(path.join(root, 'supabase'), path.join(outDir, 'supabase'), { recursive: true });
fs.cpSync(path.join(root, 'docs', 'fullstack', 'README.md'), path.join(outDir, 'README.md'));

// Update imports in copied files to local relative paths
const replaceInDir = (dir, replacer) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) replaceInDir(full, replacer);
    else if (/\.(ts|tsx|css|js)$/.test(entry.name)) {
      const content = fs.readFileSync(full, 'utf8');
      const next = replacer(content, full);
      if (next !== content) fs.writeFileSync(full, next);
    }
  }
};

replaceInDir(path.join(outDir, 'src'), (content, filePath) => {
  const isInsideUiComponents = filePath.includes(`${path.sep}src${path.sep}ui${path.sep}components${path.sep}`);
  const typesPath = isInsideUiComponents ? '../../types' : './types';
  return content
    .replace(/@laundryflow\/shared-types/g, typesPath)
    .replace(/@laundryflow\/design-tokens\/tokens\.css/g, './tokens.css')
    .replace(/@laundryflow\/ui/g, './ui');
});

// Rewrite package.json without workspace dependencies
const pkgPath = path.join(outDir, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
pkg.name = 'daplaundry-fullstack';
delete pkg.dependencies['@laundryflow/design-tokens'];
delete pkg.dependencies['@laundryflow/shared-types'];
delete pkg.dependencies['@laundryflow/ui'];
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');

// Update tailwind content paths
const twPath = path.join(outDir, 'tailwind.config.js');
fs.writeFileSync(
  twPath,
  fs.readFileSync(twPath, 'utf8').replace(/\s*'..\/..\/packages\/ui\/src\/\*\*\/\*\.\{js,ts,jsx,tsx\}',?/g, '')
);

try {
  execSync('cd release && zip -r LaundryFlow-Fullstack.zip LaundryFlow-Fullstack', { stdio: 'inherit' });
  console.log('Created release/LaundryFlow-Fullstack.zip');
} catch {
  console.log('Staged standalone folder at release/LaundryFlow-Fullstack (zip command unavailable)');
}
