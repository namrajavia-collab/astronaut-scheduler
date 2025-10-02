interface Command { execute(): void; }
class Light { on() { console.log('Light on'); } off() { console.log('Light off'); } }
class LightOnCommand implements Command { constructor(private light: Light){} execute(){ this.light.on(); } }
class LightOffCommand implements Command { constructor(private light: Light){} execute(){ this.light.off(); } }
class Remote { setCommand(cmd: Command){ this.cmd = cmd } press(){ this.cmd.execute(); } private cmd!: Command }

const light = new Light(), remote = new Remote();
remote.setCommand(new LightOnCommand(light)); remote.press();
remote.setCommand(new LightOffCommand(light)); remote.press();
