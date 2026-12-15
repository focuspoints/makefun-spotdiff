import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

// 从脚本所在目录取材，运行器的工作目录可以是任意位置。
function deliverFolder(relative: string) {
  const source = join(import.meta.dirname, relative);
  const target = join(destination, relative);
  mkdirSync(target, { recursive: true, mode: 0o755 });
  for (const item of readdirSync(source, { withFileTypes: true })) {
    if (item.name.startsWith('.')) continue;
    if (item.isDirectory()) {
      deliverFolder(join(relative, item.name));
    } else if (item.isFile()) {
      const bytes = readFileSync(join(source, item.name));
      writeFileSync(join(target, item.name), bytes, { mode: 0o644 });
    } else {
      throw new Error(`遇到非常规文件 ${item.name}`);
    }
  }
}

deliverFolder('game');
deliverFolder('screenshots');

const dossier = buildDossier(destination, {
  text_max_bytes: 160 * 1024,
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
});
if (dossier.byteLength > 1572864) throw new Error('评审材料超过 1.5 MiB');
writeFileSync(join(destination, 'dossier.json'), dossier, { mode: 0o644 });
