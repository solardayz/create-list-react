import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Custom plugin to handle events.json persistence
const eventsApiPlugin = () => {
  return {
    name: 'events-api-plugin',
    configureServer(server) {
      server.middlewares.use('/api/events', (req, res, next) => {
        const eventsFilePath = path.resolve(__dirname, 'src/data/events.json')
        
        if (req.method === 'GET') {
          try {
            const data = fs.readFileSync(eventsFilePath, 'utf8')
            res.setHeader('Content-Type', 'application/json')
            res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate')
            res.end(data)
          } catch (error) {
            console.error('Error reading events file:', error)
            res.statusCode = 500
            res.end(JSON.stringify({ error: 'Failed to read events.json' }))
          }
        } else if (req.method === 'POST') {
          let body = ''
          req.on('data', chunk => {
            body += chunk.toString()
          })
          req.on('end', () => {
            try {
              const parsed = JSON.parse(body)
              fs.writeFileSync(eventsFilePath, JSON.stringify(parsed, null, 2), 'utf8')
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ success: true }))
            } catch (error) {
              console.error('Error writing events file:', error)
              res.statusCode = 400
              res.end(JSON.stringify({ error: 'Invalid JSON or failed to write' }))
            }
          })
        } else {
          next()
        }
      })
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), eventsApiPlugin()],
})
