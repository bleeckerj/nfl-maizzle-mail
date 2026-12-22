// Copies own their files and schema. The original renderer still determines
// data normalization, publication rules and existing typography approvals.
import fs from 'node:fs';
import path from 'node:path';

export function templateOrigin(repoRoot, name) {
  if (!repoRoot || !name) return name;
  const file = path.join(repoRoot, 'templates', name, 'newsletter.schema.json');
  if (!fs.existsSync(file)) return name;
  const origin = JSON.parse(fs.readFileSync(file, 'utf8'))['x-nfl-template-origin'];
  if (origin === undefined) return name;
  if (typeof origin !== 'string' || !/^[\w-]+$/.test(origin)) throw new Error('Invalid template origin');
  return origin;
}
