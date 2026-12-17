import 'dotenv/config';

import app from './app.js';
import { testDatabaseConnection } from './database/db.js';


const PORT = process.env.PORT || 3000;

async function startServer() {
  await testDatabaseConnection();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer();