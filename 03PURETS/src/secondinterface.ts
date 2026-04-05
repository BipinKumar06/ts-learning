interface iTakePhoto{
    cameraMode:string
    filter:string
    brust:number
}
interface iStory{
    createStory():void
}
class Instagram implements iTakePhoto{
    constructor(
        public cameraMode:string,
        public filter:string,
        // public brust:string // wrong as interface have type of brust -> number
        public brust:number
    ){}
}

class Youtube implements iTakePhoto,iStory{
    constructor(
        public cameraMode:string,
        public filter:string,
        public brust:number,
        public short:string
    ){}
    createStory(){
        console.log("story was created")
    }
}