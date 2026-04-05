"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function addTwo(num) {
    num.toFixed(2);
    return num + 2.0;
}
// addTwo return number as type beside function write number
function getUpper(val) {
    return val.toUpperCase();
}
console.log(addTwo(5));
console.log(getUpper("AHello"));
function signUpUser(name, email, ispaid) {
}
var loginUser = function (name, email, ispaid) {
    if (ispaid === void 0) { ispaid = false; }
};
signUpUser("Bipin", "bk20010608@gmail.com", true);
loginUser("b", "b@gmail.com");
// function getvalue(num:number):boolean{
//     if(num<5)return true
//     else return "200|Ok"
// }
var gethello = function (name) { return "hello" + name; };
var heroes = ["thor", "Captain America", "SpiderMan"];
// const heroes=[1,2,3]
var sumaary = heroes.map(function (hero) {
    return "hero is ".concat(hero);
    // return 1
});
console.log(heroes);
console.log(sumaary);
function consoleError(errmsg) {
    console.log(errmsg);
}
// The never type represents values which are never observed. In a return type, this means that the function throws an exception or terminates execution of the program.
function handleError(errmsg) {
    throw new Error(errmsg);
}

