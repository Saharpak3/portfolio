import { spawnSync } from 'node:child_process'
import { cpSync, existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('.', import.meta.url))
const airline = path.join(root, 'projects', 'air-parsian')
const github = process.argv.includes('--github-pages')
const target = github ? 'github-pages' : ''

function run(command, args, cwd, env = process.env) {
  const result = spawnSync(command, args, { cwd, env, stdio: 'inherit' })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}

function next(project) {
  return createRequire(path.join(project, 'package.json')).resolve('next/dist/bin/next')
}

if (!existsSync(path.join(airline, 'node_modules', 'next', 'package.json'))) {
  const npmCli = process.env.npm_execpath
  if (!npmCli) throw new Error('Run the build with npm to install the Velaryn Airways dependencies.')
  run(process.execPath, [npmCli, 'ci', '--include=dev'], airline)
}

run(process.execPath, [next(airline), 'build', '--webpack'], airline, {
  ...process.env,
  AIR_PARSIAN_BASE_PATH: github ? '/portfolio/air-parsian' : '/air-parsian',
})

run(process.execPath, [next(root), 'build', '--webpack'], root, {
  ...process.env,
  PORTFOLIO_BUILD_TARGET: target,
})

cpSync(path.join(airline, 'out'), path.join(root, 'out', 'air-parsian'), { recursive: true })
