// console.log("typescript is here still");
// console.log("typescript is amazing")
// class User {
//     public email: string
//     // #name:string  // aslo used for declaring private hash is for javascript world but private is not in js
//     private name: string
//     city: string = "Ranchi"
//     constructor(email: string, name: string) {
//         this.email = email;
//         //    this.#name = name;
//         this.name = name;
//     }
//     getName(): string {
//         return this.name;
//     }
// }
class User{
    public readonly city:string="Ranchi"
    protected _courcecount:number=1
    constructor(
        public email:string,
        private name:string
    ){}
    getName():string{
        return this.name
    }
    setName(name:string){
        this.name=name;
    }
    getcourseCount():number{
        return this._courcecount;
    }
    setcourceCount(courseNum:number){
     if(courseNum<=1){
        throw new Error("Course count should be greater than 1");
     }
     this._courcecount=courseNum;
    }
    private deleteToken(){
        console.log("Token deleted");
    }
}
class SubUser extends User{
   isFamily:boolean=true
   changeCourseCount(){
    this._courcecount=4;
   }
}
const Bipin: User = new User("bipin@example.com", "Bipin")
console.log(Bipin.getName())
Bipin.setName("Bipin Kumar")
console.log(Bipin.getName())
try{
    Bipin.setcourceCount(1)
}
catch(err){
    console.log(err);
}
console.log(Bipin.city)

