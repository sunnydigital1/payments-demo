import http from 'node:http'
import { createApp } from './app.js'

const app = await createApp()
const port = Number(process.env.PORT || 3000)

http.createServer(async (req, res) => {
  let raw = ''
  for await (const chunk of req) raw += chunk
  const { status, body } = await app.handle(req.method, req.url.split('?')[0], raw ? JSON.parse(raw) : {})
  res.writeHead(status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(body))
}).listen(port, () => console.log(`payments-demo on http://localhost:${port}`))
