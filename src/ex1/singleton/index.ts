class AppConfig {
  private static _instance: AppConfig | null = null;
  private settings: Record<string,string> = {};
  private constructor(){}
  static instance(){ if(!AppConfig._instance) AppConfig._instance = new AppConfig(); return AppConfig._instance; }
  set(k:string,v:string){ this.settings[k]=v }
  get(k:string){ return this.settings[k] }
}
const a = AppConfig.instance(); a.set('env','prod'); console.log(AppConfig.instance().get('env'));
