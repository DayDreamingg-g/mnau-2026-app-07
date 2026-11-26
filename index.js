import {app} from './app.js';
import {logger} from './logger.js';
const PORT = Number(process.env.PORT ?? 3000);
const server = app.listen(PORT, '127.0.0.1', () => {
  logger.emit('log',{level:'info',
    message:`Server started successfully at http://localhost:${PORT}`});
});
server.on('error', error => {
  logger.emit('log',{level:'error',message:error.message});
  process.exitCode = 1;
});
