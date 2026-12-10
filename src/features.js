// Feature modules register themselves here. Each one adds routes to the service.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'features')

export async function loadFeatures() {
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort() : []
  const routes = {}
  for (const f of files) {
    const mod = await import(pathToFileURL(path.join(dir, f)).href)
    Object.assign(routes, mod.routes || {})
  }
  return routes
}
