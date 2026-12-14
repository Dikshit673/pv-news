import { createServer } from 'node:http';

import app from './app.js';
import { env } from './config/env.js';

const port = env.PORT || 3586;
const server = createServer(app);

if (require.main === module) {
  server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

export default server;
