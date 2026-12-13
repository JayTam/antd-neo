import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import getReleasePlan from '@changesets/get-release-plan';
import { packages, planRelease, registryInfo } from './plan.mjs';

const [channel, destination] = process.argv.slice(2);
const out = resolve(destination);
mkdirSync(out, { recursive: true });
const { changesets, preState } = await getReleasePlan(process.cwd());
const pending = changesets.some((c) => c.releases.length) || preState?.mode === 'exit';
const originals = packages.map(({ dir }) => readFileSync(`${dir}/package.json`, 'utf8'));

function pack({ dir, file }) {
  const path = resolve(out, file);
  execFileSync('pnpm', ['pack', '--out', path], { cwd: dir });
  const pkg = JSON.parse(execFileSync('tar', ['-xOf', path, 'package/package.json']));
  const files = new Set(execFileSync('tar', ['-tzf', path], { encoding: 'utf8' }).split('\n'));
  for (const entry of [pkg.main, pkg.module, pkg.typings]) {
    assert(files.has(`package/${entry}`), `${file} 缺少入口 ${entry}`);
  }
  return pkg;
}

let manifests;
try {
  if (channel === 'canary') {
    const { GITHUB_RUN_ID: id, GITHUB_RUN_ATTEMPT: attempt } = process.env;
    assert(/^\d+$/.test(id) && /^\d+$/.test(attempt), 'canary 需要 GitHub Actions 运行编号');
    packages.forEach(({ dir }, i) => {
      const pkg = JSON.parse(originals[i]);
      pkg.version = `0.0.0-canary.${id}.${attempt}`;
      if (dir === '.') pkg.dependencies[packages[0].name] = 'workspace:*';
      writeFileSync(`${dir}/package.json`, JSON.stringify(pkg));
    });
  }
  manifests = packages.map(pack);
} finally {
  if (channel === 'canary') {
    packages.forEach(({ dir }, i) => writeFileSync(`${dir}/package.json`, originals[i]));
  }
}

const registry = await Promise.all(packages.map((pkg) => registryInfo(pkg.name)));
const plan = planRelease(channel, manifests, registry, pending);
const summary = [`## npm · ${channel} · ${process.env.GITHUB_SHA ?? 'local'}`];
for (const pkg of plan) {
  summary.push(`- ${pkg.name}@${pkg.version} — ${pkg.exists ? '已存在，跳过' : '待发布'}`);
  if (!pkg.exists) {
    console.log(`npm dry-run · ${pkg.name}@${pkg.version} · ${channel}`);
    execFileSync(
      'npm',
      [
        'publish',
        pkg.file,
        '--dry-run',
        '--access',
        'public',
        '--tag',
        channel,
        '--ignore-scripts',
        '--loglevel=error',
      ],
      { cwd: out, stdio: 'inherit' },
    );
  }
}
console.log(summary.join('\n'));
if (process.env.GITHUB_STEP_SUMMARY)
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary.join('\n') + '\n');
writeFileSync(resolve(out, 'plan.json'), JSON.stringify(plan.filter((pkg) => !pkg.exists)));
