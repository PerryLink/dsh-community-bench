import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const templatePath = fileURLToPath(new URL('../client.template.js', import.meta.url))

function loadModule(snapshotReplacement) {
  const template = readFileSync(templatePath, 'utf8')
    .replace('__SNAPSHOT__', snapshotReplacement)
    .replace('__SITE_URL__', '"https://example.test/"')
    .replace('__REGISTRY_URL__', '"https://example.test/registry.json"')
  let spec
  const React = {
    createElement: (...args) => args,
    useState: (init) => [typeof init === 'function' ? init() : init, () => {}],
    useCallback: (fn) => fn,
    useEffect: () => {},
  }
  const context = { window: { __ModuleLoader__: { load(value) { spec = value } } }, URL, console, require: (name) => name === 'react' ? React : {} }
  context.globalThis = context
  vm.runInNewContext(template, context)
  return spec.factory((name) => name === 'react' ? React : {})
}

test('a malformed bundled snapshot renders the tab with an error instead of throwing', () => {
  const mod = loadModule('{}')
  let component
  const ctx = {
    effect: (fn) => fn(),
    locale: { register: () => {}, bind: () => (key) => key },
    slots: { inject: (_slot, fn) => fn(), register: (_opts, comp) => { component = comp; return () => {} } },
  }
  mod.apply(ctx)
  const rendered = component({})
  assert.ok(rendered)
  assert.match(JSON.stringify(rendered), /registry has no surfaces/)
})

test('rows with non-HTTPS/non-github repo URLs render without a link', () => {
  const snapshot = JSON.stringify({ surfaces: [{ id: 's', leaderboard: [{ pluginId: 'p', name: 'P', author: 'A', repo: 'javascript:alert(1)', unrated: true }], top3: [] }], stats: {}, contributors: [] })
  const mod = loadModule(snapshot)
  let component
  const ctx = {
    effect: (fn) => fn(),
    locale: { register: () => {}, bind: () => (key) => key },
    slots: { inject: (_slot, fn) => fn(), register: (_opts, comp) => { component = comp; return () => {} } },
  }
  mod.apply(ctx)
  const serialized = JSON.stringify(component({}))
  assert.equal(serialized.includes('javascript:alert(1)'), false)
})
