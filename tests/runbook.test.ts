import { describe, it, expect } from 'vitest';
import { execFileSync, spawnSync } from 'node:child_process';
import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  existsSync,
  copyFileSync,
  symlinkSync,
  rmSync,
} from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
describe('Safe clean', () => {
  it('refuses tracked artifacts and symlink ancestors before deleting anything', () => {
    const root = mkdtempSync(join(tmpdir(), 'email-clean-'));
    try {
      mkdirSync(join(root, 'scripts'));
      copyFileSync(
        resolve('scripts/clean.mjs'),
        join(root, 'scripts/clean.mjs'),
      );
      execFileSync('git', ['init', '-q'], { cwd: root });
      mkdirSync(join(root, 'packages/emails/dist'), { recursive: true });
      writeFileSync(join(root, 'packages/emails/dist/keep.txt'), 'tracked');
      execFileSync('git', ['add', 'packages/emails/dist/keep.txt'], {
        cwd: root,
      });
      const clean = () =>
        spawnSync(process.execPath, ['scripts/clean.mjs'], { cwd: root });
      expect(clean().status).not.toBe(0);
      expect(existsSync(join(root, 'packages/emails/dist/keep.txt'))).toBe(
        true,
      );
      execFileSync('git', ['rm', '--cached', 'packages/emails/dist/keep.txt'], {
        cwd: root,
      });
      mkdirSync(join(root, 'outside/api/dist'), { recursive: true });
      writeFileSync(join(root, 'outside/api/dist/keep.txt'), 'outside');
      symlinkSync(join(root, 'outside'), join(root, 'apps'));
      expect(clean().status).not.toBe(0);
      expect(existsSync(join(root, 'packages/emails/dist/keep.txt'))).toBe(
        true,
      );
      expect(existsSync(join(root, 'outside/api/dist/keep.txt'))).toBe(true);
      rmSync(join(root, 'apps'));
      writeFileSync(join(root, '.env'), 'fixture');
      mkdirSync(join(root, 'node_modules'));
      expect(clean().status).toBe(0);
      expect(existsSync(join(root, 'packages/emails/dist'))).toBe(false);
      expect(existsSync(join(root, '.env'))).toBe(true);
      expect(existsSync(join(root, 'node_modules'))).toBe(true);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
