const score:Array<number> = []
const names:Array<string> = []

function identityOne(val:boolean|number):boolean|number{
   return val;
}

function identityTwo(val:any):any{
    return val;
}
function identtityThree<Type>(val:Type):Type{
   return val
}
const s=identtityThree<string>("demo")
console.log(s)
function identityFour<T>(val:T):T{
    return val;
}

interface Bottle{
    brand:string
    type:number
}
class Bottle1 implements Bottle{
constructor( 
    public brand:string,
    public type:number
){}
}
console.log(identityFour<Bottle1>(new Bottle1("def",121)))
console.log(identityFour<Bottle>(new Bottle1("def",121)))

//  Generice in Arrays and Arrow Functions

function getSearchProducts<T>(products:T[]):T{
    // do some database operations
    const myIndex=3
    return products[myIndex]
}

const getMoreSearchProducts = <T,>(products:T[]) : T => {
    // do some database operations
     const myIndex=4
    return products[4]
}

interface Database{
    connection:string,
    username:string,
    password:string
}
function anotherFunction<T,U extends Database>(val1:T,val2:U):object{
    return{
        val1,val2
    }
}

console.log(anotherFunction(3,{connection:"sfg",username:"dg",password:"gtrf"}))

interface course{
    name:string,
    author:string,
    subject:string
}
class Sellable<T>{
    public cart:T[]=[]
    addToCart(product:T){
        this.cart.push(product)
    }
}