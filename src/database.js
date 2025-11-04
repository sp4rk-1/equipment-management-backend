import { createPool } from 'mysql2/promise'
import { EnvConfig } from './config/env.config.js'

const {
  dbHost,
  dbUser,
  dbPassword,
  dbPort,
  dbName
} = EnvConfig()

export const pool = createPool({
  host: dbHost,
  user: dbUser,
  password: dbPassword,
  port: dbPort,
  database: dbName
})
