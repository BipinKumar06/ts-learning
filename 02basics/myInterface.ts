interface User {
    readonly dbId:number
    email:string,
    userId:number,
    goggleId?:string,
    // startTrial?:()=> string
    // startTrial():string
    startTrial:()=>string
    getCoupon(couponname:string,value:number):string
}

interface User {   // reopening of the interface
    githubToken:string
}


// inheritance in interface
interface Admin extends User{
    role:"admin" | "ta" | "learner"
}
// a type cannot be changed after being declared

const bipin : User = {dbId:2341,email:"dbfjdg@gmail.com",
userId:1234,
startTrial:()=>{
    return "trail started"
},
getCoupon(name:"dwnebgeierg",off:10){
    return "febt" 
},
githubToken:"gitfrgr"
}
const renu : Admin = {dbId:2341,email:"dbfjdg@gmail.com",
role: "admin",
userId:1234,
startTrial:()=>{
    return "trail started"
},
getCoupon(name:"dwnebgeierg",off:10){
    return "febt" 
},
githubToken:"gitfrgr"
}
export{}



function signUpUser(name:string,email:string,ispaid:boolean){

}
let loginUser=(name:string,email:string,ispaid:boolean=false) =>{
    console.log(name)
}
signUpUser("Bipin","bk20010608@gmail.com",true)
loginUser("b","b@gmail.com")


type hero = "SpiderMan" | "SuperMan" | "BatMan";

interface HeroDetail{
    readonly heroId:string,
    name:hero,
    power: Array<string>,
    isFly?: boolean
}

let hero1 : HeroDetail = {
    heroId:"dsknf",
    name: "SpiderMan",
    power: ["WebShooter", "Fighter"]
}


console.log(hero1.heroId)

class EmpDetails{
    readonly #empId:string;
    name:string

    constructor(empId:string, name:string){
        this.#empId = empId;
        this.name = name;
    }
    getEmpId():string{
        return this.#empId;
    }
}

const empDetails = new EmpDetails("102", "201");
console.log(empDetails.getEmpId());
