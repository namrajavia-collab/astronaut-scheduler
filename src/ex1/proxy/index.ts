interface Image { display(): void }
class RealImage implements Image { constructor(private filename:string){} display(){ console.log('Displaying', this.filename) } }
class ImageProxy implements Image {
  private real?: RealImage;
  constructor(private filename:string){}
  display(){ if(!this.real) this.real = new RealImage(this.filename); this.real.display(); }
}
const img = new ImageProxy('space.png'); img.display();
