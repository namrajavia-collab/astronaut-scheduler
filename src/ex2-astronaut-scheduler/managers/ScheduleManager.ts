import Task from '../models/Task';
import { rangesOverlap } from '../utils/TimeUtils';
import { Observer } from '../observers/ConflictObserver';
import logger from '../../common/logger';

export default class ScheduleManager {
  private static instance: ScheduleManager | null = null;
  private tasks: Map<string, Task> = new Map();
  private observers: Observer[] = [];

  private constructor() {}

  static getInstance(): ScheduleManager {
    if (!ScheduleManager.instance) ScheduleManager.instance = new ScheduleManager();
    return ScheduleManager.instance;
  }

  addObserver(o: Observer) { this.observers.push(o); }

  removeObserver(o: Observer) { this.observers = this.observers.filter(x => x !== o); }

  private notifyAll(msg: string) { this.observers.forEach(o => o.notify(msg)); }

  addTask(t: Task): void {
    // Check conflicts
    for (const existing of this.tasks.values()) {
      if (rangesOverlap(existing.startMin, existing.endMin, t.startMin, t.endMin)) {
        const msg = `Task "${t.description}" conflicts with existing task "${existing.description}" (${existing.toString()})`;
        this.notifyAll(msg);
        logger.error(msg);
        throw new Error(`Task conflicts with existing task "${existing.description}"`);
      }
    }
    this.tasks.set(t.id, t);
    logger.info(`Task added: ${t.description}`);
  }

  removeTaskByDescription(description: string): boolean {
    const found = Array.from(this.tasks.values()).find(x => x.description.toLowerCase() === description.toLowerCase());
    if (!found) return false;
    this.tasks.delete(found.id);
    logger.info(`Task removed: ${found.description}`);
    return true;
  }

  listTasks(): Task[] {
    return Array.from(this.tasks.values()).sort((a, b) => a.startMin - b.startMin);
  }

  findById(id: string): Task | undefined { return this.tasks.get(id); }

  markCompleted(description: string): boolean {
    const t = Array.from(this.tasks.values()).find(x => x.description.toLowerCase() === description.toLowerCase());
    if (!t) return false;
    t.completed = true;
    logger.info(`Task completed: ${t.description}`);
    return true;
  }

  listByPriority(p: string): Task[] {
    const up = p.charAt(0).toUpperCase() + p.slice(1).toLowerCase();
    return Array.from(this.tasks.values()).filter(t => t.priority === up).sort((a,b)=>a.startMin-b.startMin);
  }
}
