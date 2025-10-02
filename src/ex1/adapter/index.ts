// Our interface
interface PaymentProcessor { pay(amount:number): void }
// 3rd-party incompatible class:
class OldProcessor { makePayment(cents:number){ console.log('paid', cents/100) } }
// Adapter:
class PaymentAdapter implements PaymentProcessor {
  constructor(private old: OldProcessor){}
  pay(amount:number){ this.old.makePayment(Math.round(amount*100)); }
}
const adapter = new PaymentAdapter(new OldProcessor()); adapter.pay(10.5);
