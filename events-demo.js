import {EventEmitter} from 'node:events';
const emitter = new EventEmitter();
emitter.on('userLoggedIn', username => {
  console.log(`User ${username} has logged in.`);
});
emitter.emit('userLoggedIn', 'Oleksandr');
