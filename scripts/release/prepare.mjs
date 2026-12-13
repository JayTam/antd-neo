import { execFileSync } from 'node:child_process';
import getReleasePlan from '@changesets/get-release-plan';
import semver from 'semver';
import { readFileSync } from 'node:fs';
import { packages } from './plan.mjs';

const channel = process.argv[2];
if (!['beta', 'latest'].includes(channel)) throw new Error('请选择 beta 或 latest');

const { changesets, preState } = await getReleasePlan(process.cwd());
const hasBeta = packages.some(({ dir }) => {
  const { version } = JSON.parse(readFileSync(dir + '/package.json', 'utf8'));
  return semver.prerelease(version)?.[0] === 'beta';
});
const promote = channel === 'latest' && (preState || hasBeta);
if (!changesets.length && !promote) {
  console.log('没有待处理的 changeset。已有版本可直接在 publish 中演练。');
  process.exit(0);
}

function pnpm(...args) {
  execFileSync('pnpm', args, { stdio: 'inherit' });
}

// 首批 beta.1 手工设定，仓库尚无 pre.json。由 Changesets 统一管理后续 beta 和转正。
if (!preState && (channel === 'beta' || hasBeta)) pnpm('changeset', 'pre', 'enter', 'beta');
if (promote) pnpm('changeset', 'pre', 'exit');
pnpm('run', 'version-packages');
pnpm('install', '--lockfile-only', '--ignore-scripts', '--no-frozen-lockfile');
