import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import plansRouter from './routes/plans.js'
import { showRoutes } from 'hono/dev'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Server running fine')
})

app.route("/plan", plansRouter)

// To list all routes
showRoutes(app)

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
