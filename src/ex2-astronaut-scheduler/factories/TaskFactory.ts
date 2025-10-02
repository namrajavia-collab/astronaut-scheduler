import Task, { Priority } from '../models/Task';
import { parseTimeToMinutes } from '../utils/TimeUtils';
import { v4 as uuidv4 } from 'uuid';

export default class TaskFactory {
  static create(description: string, start: string, end: string, priority: string): Task {
    if (!description || description.trim().length === 0) throw new Error('Description required');
    const startMin = parseTimeToMinutes(start);
    const endMin = parseTimeToMinutes(end);
    if (endMin <= startMin) throw new Error('End time must be after start time');
    const p = TaskFactory.normalizePriority(priority);
    return new Task(uuidv4(), description.trim(), startMin, endMin, p);
  }

  static normalizePriority(p: string): Priority {
    const s = (p || '').trim().toLowerCase();
    if (s === 'high') return 'High';
    if (s === 'medium') return 'Medium';
    return 'Low';
  }
}
