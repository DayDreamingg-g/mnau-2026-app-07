import {EventEmitter} from 'node:events';
import chalk from 'chalk';
export const logger = new EventEmitter();
const colors = {info:chalk.green, warning:chalk.yellow, error:chalk.red};
logger.on('log', ({level = 'info', message}) => {
  const color = colors[level] ?? colors.info;
  const time = new Date().toLocaleString('uk-UA');
  console.log(color(`[${time}] ${level.toUpperCase()}: ${message}`));
});
