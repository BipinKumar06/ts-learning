"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//how object created and how it's works and what new things added to object
var User = {
    name: "Bipin",
    email: "bipin@gmail.com",
    isActive: true
};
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
function createCourse(user) {
    return { name: user.name, price: user.price };
}
var coursename = createCourse({ name: "thick and grow rich", email: "@think@grow.com", price: 150 });
console.log(coursename.name + " " + coursename.price);
var myUser = {
    _id: "12345",
    name: "sknf",
    email: "sknffef@gmail.com",
    isActive: true
};
myUser.isActive = false;
