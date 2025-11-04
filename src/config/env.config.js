process.loadEnvFile('../.env')

const {
  DB_HOST: dbHost,
  DB_USER: dbUser,
  DB_PASSWORD: dbPassword,
  DB_PORT: dbPort,
  DB_NAME: dbName,
  PORT: port
} = process.env

export const EnvConfig = () => ({
  dbHost,
  dbUser,
  dbPassword,
  dbPort,
  dbName,
  port
})
