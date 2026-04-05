console.log(1)

abstract class TakePhoto{
    constructor(
        public cameraMode:string,
        public filter:string
    ){}
    getCameraMode():string{
      return this.cameraMode
    }
    getReelTime():number{
        return 8;
    }
    abstract getFilteMode():void
}
class Instagramabs extends TakePhoto{
    constructor(
        public cameraMode:string,
        public filter:string,
        public brust:number
    ){
        super(cameraMode,filter)
    }
    getFilteMode(): void {
        console.log(this.filter)
    }
}
// const Bpn = new TakePhoto("test","test");  abstract class object cannot be created

const bn : Instagramabs = new Instagramabs("test","fil",1);
let t:number=bn.getReelTime();
console.log(t);
console.log(bn.getFilteMode())