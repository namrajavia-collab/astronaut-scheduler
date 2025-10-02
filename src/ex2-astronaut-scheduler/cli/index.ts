import readline from 'readline';
import logger from '../../common/logger';
import TaskFactory from '../factories/TaskFactory';
import ScheduleManager from '../managers/ScheduleManager';
import { ConflictObserver } from '../observers/ConflictObserver';

const schedule = ScheduleManager.getInstance();
const conflictObserver = new ConflictObserver();
schedule.addObserver(conflictObserver);

const rl = readline.createInterface({ input: process.stdin, output: process.stdout, prompt: 'astronaut> ' });

console.log('Astronaut Daily Schedule Organizer');
console.log('Commands: add | remove | view | edit (optional) | complete | view-priority | exit');
rl.prompt();

rl.on('line', async (line) => {
  const [cmd, ...rest] = line.trim().split(' ');
  try {
    switch (cmd) {
      case 'add': {
        // Expected rest: description "Start" "End" priority OR prompt interactive
        // We'll do a simple interactive flow for clarity:
        const description = await questionAsync('Description: ');
        const start = await questionAsync('Start (HH:MM): ');
        const end = await questionAsync('End (HH:MM): ');
        const priority = await questionAsync('Priority (High/Medium/Low): ');
        const task = TaskFactory.create(description, start, end, priority);
        schedule.addTask(task);
        console.log('Task added successfully.');
        break;
      }
      case 'remove': {
        const desc = rest.join(' ');
        const toRemove = desc || await questionAsync('Description to remove: ');
        const ok = schedule.removeTaskByDescription(toRemove);
        console.log(ok ? 'Task removed successfully.' : 'Task not found.');
        break;
      }
      case 'view': {
        const all = schedule.listTasks();
        if (all.length === 0) console.log('No tasks scheduled for the day.');
        else all.forEach(t => console.log(t.toString()));
        break;
      }
      case 'complete': {
        const desc = rest.join(' ') || await questionAsync('Description to mark complete: ');
        const ok = schedule.markCompleted(desc);
        console.log(ok ? 'Task marked completed.' : 'Task not found.');
        break;
      }
      case 'view-priority': {
        const p = rest[0] || await questionAsync('Priority (High/Medium/Low): ');
        const tasks = schedule.listByPriority(p);
        if (tasks.length === 0) console.log('No tasks found for that priority.');
        else tasks.forEach(t => console.log(t.toString()));
        break;
      }
      case 'exit':
        console.log('Goodbye!');
        rl.close();
        break;
      case '':
        break;
      default:
        console.log(`Unknown command: ${cmd}`);
    }
  } catch (err: any) {
    logger.error(err.message || err);
    console.error('Error:', err.message || err);
  }
  rl.prompt();
}).on('close', () => {
  console.log('Exiting.');
  process.exit(0);
});

function questionAsync(q: string): Promise<string> {
  return new Promise(resolve => rl.question(q, ans => resolve(ans)));
}
