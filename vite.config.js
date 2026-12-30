import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createApi } from './server/api.js'

const file = process.env.DB_FILE ?? fileURLToPath(new URL('./data/db.json', import.meta.url))
const use = (server) => { server.middlewares.use(createApi(file)) }

export default defineConfig({
  plugins: [react(), { name: 'gps-core-api', configureServer: use, configurePreviewServer: use }],
  server: { watch: { ignored: ['**/data/**'] } },
})
