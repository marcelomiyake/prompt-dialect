// Lays out the folder the engine tests run in: npm run test:plugin.
//
// `claude plugin test` runs the *.test.ts files under the plugin folder, but
// plugin/ holds only what a user installs, so the tests are not kept there.
// This lays the plugin and the tests side by side in .engine-tests/ (ignored
// by git, and laid out afresh on every run). The npm script then runs
// `claude plugin test` on it, inside Claude Code's own engine.
import { cpSync, rmSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const plugin = join(root, 'plugin')
const generatedTypes = join(plugin, '.claude-plugin/types')

const workspace = join(root, '.engine-tests')
rmSync(workspace, { recursive: true, force: true })
cpSync(plugin, workspace, { recursive: true, filter: source => !source.startsWith(generatedTypes) })
cpSync(join(root, 'tests/engine'), join(workspace, 'tests/engine'), { recursive: true })
