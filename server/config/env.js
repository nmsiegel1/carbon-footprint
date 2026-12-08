const fs = require('fs');
const path = require('path');

// load server/.env for local development; hosted environments set real env vars instead
const envFile = path.join(__dirname, '../.env');
if (fs.existsSync(envFile)) {
  process.loadEnvFile(envFile);
}
