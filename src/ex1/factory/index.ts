abstract class Vehicle { abstract drive(): void; }
class Car extends Vehicle { drive(){ console.log('Car driving'); } }
class Truck extends Vehicle { drive(){ console.log('Truck hauling'); } }
class VehicleFactory {
  static create(type: string): Vehicle {
    if (type === 'car') return new Car();
    if (type === 'truck') return new Truck();
    throw new Error('Unknown');
  }
}
const v = VehicleFactory.create('car'); v.drive();
