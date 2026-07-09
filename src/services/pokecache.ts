export type CacheEntry<T>={
  createdAt:number,
  val:T
}
export class Cache{
  #cache=new Map<string,CacheEntry<any>>()
  #reapIntervalid:NodeJS.Timeout|undefined=undefined;
  #interval:number=5000;

  constructor(interval:number=5000){
    this.#startReapLoop();
    this.#interval=interval;
      console.log("New PokeAPI created");
  }

  add<T>(key:string,val:T):void{
    const entry:CacheEntry<T>={
      createdAt:Date.now(),
      val:val
    }
    this.#cache.set(key,entry)
  }

  get<T>(key:string):CacheEntry<T>|undefined{
    return this.#cache.get(key)as CacheEntry<T> | undefined;
  }

  #startReapLoop(){
    this.#reapIntervalid=setInterval(()=>{
      this.#reap()
    },this.#interval)
  }
  #reap(){
    for(const [key,value] of this.#cache){
      if(value.createdAt<(Date.now() - this.#interval)){
        this.#cache.delete(key);
      }
    }

  }
  stopReapLoop(){
    if(this.#reapIntervalid){
      clearInterval(this.#reapIntervalid);
      this.#reapIntervalid=undefined;
    }
  }
}