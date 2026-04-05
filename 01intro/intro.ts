interface User1 {
    name: string;
    age: number;
    getUser():User1
}
const user : User1 = { name: "Bipin", age: 25, getUser():User1{
    //recursive call infinite call
    // return this.getUser();
    // this is the code which gives userDetails
    return user;
}}
console.log("Bipin");
console.log(user.getUser().getUser());