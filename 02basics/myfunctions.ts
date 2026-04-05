function addTwo(num:number):number{
    num.toFixed(2);
    return num+2.0;
}
// addTwo return number as type beside function write number
function getUpper(val:string){
    return val.toUpperCase();    
}
console.log(addTwo(5));

console.log(getUpper("AHello"))


function signUpUser(name:string,email:string,ispaid:boolean){

}
let loginUser=(name:string,email:string,ispaid:boolean=false) =>{
    console.log(name)
}
signUpUser("Bipin","bk20010608@gmail.com",true)
loginUser("b","b@gmail.com")

// function getvalue(num:number):boolean{
//     if(num<5)return true
//     else return "200|Ok"
// }

const gethello = (name:string):string =>{ return "hello"+name}

const heroes: string[] | Array<string>  =["thor","Captain America","SpiderMan"]
// const heroes=[1,2,3]
const sumaary=heroes.map((hero:string):string=>{
    return  `hero is ${hero}`
    // return 1
})
console.log(heroes)
console.log(sumaary)

function consoleError(errmsg:string):void{
    console.log(errmsg);
}
// The never type represents values which are never observed. In a return type, this means that the function throws an exception or terminates execution of the program.
function handleError(errmsg:string):never{
    throw new Error(errmsg);
}
export {}


function addNumber(num : number): number{
    return num+2;
}

addNumber(5)

function getUpperCase(value: String):String{
    return value.toUpperCase();
}

console.log(getUpperCase("5"));


function getFormattedValue(value: number) : number | string {
    if(value === 0){
        return "Zero";
    }   
    else if(value === 1){
        return value+2;
    }
    else return value;
}