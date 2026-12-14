import 'dotenv/config';

import { createServer } from 'node:http';

import app from './app.js';

const port = Number(process.env.PORT ?? 5585);
const server = createServer(app);

if (require.main === module) {
  server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

export default server;
