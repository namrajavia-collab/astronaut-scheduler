export type Priority = 'High' | 'Medium' | 'Low';

export default class Task {
  public id: string;
  public description: string;
  public startMin: number;
  public endMin: number;
  public priority: Priority;
  public completed: boolean;

  constructor(id: string, description: string, startMin: number, endMin: number, priority: Priority) {
    this.id = id;
    this.description = description;
    this.startMin = startMin;
    this.endMin = endMin;
    this.priority = priority;
    this.completed = false;
  }

  toString(): string {
    const start = `${Math.floor(this.startMin / 60).toString().padStart(2, '0')}:${(this.startMin % 60).toString().padStart(2, '0')}`;
    const end = `${Math.floor(this.endMin / 60).toString().padStart(2, '0')}:${(this.endMin % 60).toString().padStart(2, '0')}`;
    const status = this.completed ? '[Completed]' : '';
    return `${start} - ${end}: ${this.description} [${this.priority}] ${status}`;
  }
}
