import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { pool } from "./config/db.js";
import { logger } from "./config/logger.js";

const app = createApp();

app.listen(env.PORT, () => {
  logger.info({ port: env.PORT }, `Server running on port ${env.PORT} in ${env.NODE_ENV} mode oh and Eunice wants to see her namei guess`)
})

pool.connect()
  .then(client => {
    logger.info('DB Connected') 
    client.release()
  })
  .catch((err) => logger.error({ error: err.message }, 'DB connection failed'))
