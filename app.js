import express from 'express';
import {EventEmitter} from 'node:events';
import chalk from 'chalk';
import {logger} from './logger.js';
export const app = express();
export const emitter = new EventEmitter();
emitter.on('newRequest', url => {
  console.log(chalk.blue(`[Event] New request received: ${url}`));
});
app.use((req, res, next) => {
  emitter.emit('newRequest', req.originalUrl);
  logger.emit('log',{level:'info',message:`${req.method} ${req.path} accessed`});
  next();
});
app.get('/', (req,res) => res.send('Chalk + EventEmitter + Express = працює!'));
app.get('/info', (req,res) => {
  console.log(chalk.green('Info endpoint accessed!'));
  res.send('Олександр Степанов, КН 3/2. Практична робота 4.');
});
app.get('/error', () => { throw new Error('Навчальна помилка'); });
app.use((req,res) => {
  logger.emit('log',{level:'warning',message:'Unknown route requested'});
  res.status(404).send('Сторінку не знайдено');
});
app.use((error,req,res,next) => {
  logger.emit('log',{level:'error',message:error.message});
  res.status(500).send('Внутрішня помилка сервера');
});
