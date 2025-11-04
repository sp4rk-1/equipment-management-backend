import express from 'express'

import { EnvConfig } from './config/env.config.js'
import userRoutes from './routes/user.routes.js'
import eventRoutes from './routes/event.routes.js'
import equipmentRoutes from './routes/equipment.routes.js'

// The application is created with express
const app = express()

app.use(express.json())

const PORT = EnvConfig().port ?? 3000

// Prefix route /api
app.use('/api', userRoutes)

app.use('/api', eventRoutes)

app.use('/api', equipmentRoutes)

// The last one
app.use((req, res, next) => {
  res.status(404).json({
    message: 'URL not found'
  })
})

// On which port our app will work
app.listen(PORT, () => {
  console.log(`server listening on port http://localhost:${PORT}`)
})
