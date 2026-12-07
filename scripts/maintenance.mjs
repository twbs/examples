import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, rmSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'
const [command, ...options] = process.argv.slice(2)
const dryRun = options.includes('--dry-run')
const removeLockfiles = options.includes('--locks')

const projects = readdirSync(rootDir, { withFileTypes: true })
  .filter(entry => entry.isDirectory() && existsSync(join(rootDir, entry.name, 'package.json')))
  .map(entry => entry.name)
  .sort()

function remove(project, filename) {
  const target = join(rootDir, project, filename)
  if (!existsSync(target)) {
    return
  }

  if (dryRun) {
    console.log(`Would remove ${project}/${filename}`)
    return
  }

  rmSync(target, { force: true, recursive: true })
  console.log(`Removed ${project}/${filename}`)
}

switch (command) {
  case 'clean':
    for (const project of projects) {
      remove(project, 'node_modules')
      if (removeLockfiles) {
        remove(project, 'package-lock.json')
      }
    }
    break
  case 'update':
    for (const project of projects) {
      console.log(`Updating dependencies in ${project}`)
      if (!dryRun) {
        execFileSync(npm, ['update'], {
          cwd: join(rootDir, project),
          stdio: 'inherit'
        })
      }
    }
    break
  default:
    console.error('Usage: node scripts/maintenance.mjs <clean|update> [--locks] [--dry-run]')
    process.exitCode = 1
}
