//how object created and how it's works and what new things added to object
const User={
    name:"Bipin",
    email:"bipin@gmail.com",
    isActive:true
}
// function createUser(name:string,isPaid:boolean){}

// createUser(User.name,false)
// function createUser(user:{name:string,isPaid:boolean}){}
// let newUser={
//     name:"bipin",
//     ispaid:false,
//     email:"bipin@gmail.com"
// }
// createUser(newUser)   // wrong  // bad behaviour of object
// createUser({name:User.name,isPaid:false})

function createCourse(user:{name:string,email:string,price:number}):{name:string,price:number}{
    return {name:user.name,price:user.price}
}
const coursename:{name:string,price:number}=createCourse({name:"thick and grow rich",email:"@think@grow.com",price:150})
console.log(coursename.name+" "+coursename.price)


// introduce of type Aliases
type Mystring = string
type Id = Number | string;


// type User={
//     name:string;
//     email:string;
//     isActive:boolean;
// }
// function createUser(user:User):User{
//     return {name:user.name,email:user.email,isActive:user.isActive}
// }

// createUser({name:"",email:"",isActive:false})


// readonly and optional

type User={
    readonly _id:string
    name:string
    email:string
    isActive:boolean
    credcardDetails?:number  // ? -> declares that it's optional
}
let myUser:User = {
    _id:"12345",
    name:"sknf",
    email:"sknffef@gmail.com",
    isActive:true
}

myUser.isActive = false
// myUser._id="24543"   // error as readonly

// optional parameters added to new type using existing types
type cardNumber={
    cardnumber:string
}
type cardDate={
    cardDate:string
}
type cardDetails = cardNumber & cardDate & {
    cvv:number
}

export{}

