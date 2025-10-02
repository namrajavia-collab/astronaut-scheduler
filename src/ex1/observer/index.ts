// publisher.ts
export type Callback = (msg: string) => void;
export class Publisher {
  private subs: Callback[] = [];
  subscribe(cb: Callback) { this.subs.push(cb); }
  publish(msg: string) { this.subs.forEach(cb => cb(msg)); }
}

// usage
const p = new Publisher();
p.subscribe((m) => console.log('sub1 got', m));
p.subscribe((m) => console.log('sub2 got', m));
p.publish('Mission update: EVA at 08:00');
