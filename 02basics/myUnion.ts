// union is a combination of many data types so avoid use of any -> data type

let score:number | string = 33  // union of two data type

score = 44
score = "44"
type User = {
  name:string,
  id:number
}
type Admin = {
  username:string,
  id:number
}
let hitesh : User | Admin = {name:"hitesh",id:101}
hitesh  = {username:"hitesh",id:101}

function getDbId(id:number|string){
    if(typeof id === "string")id=id.toUpperCase()
    console.log(`Db id is ${id}`)
}
getDbId(3)
getDbId("qwe")


// arrray 
const num:number[]=[1,2,3,4]
const name:string[]=["sdef","frgr"]
const data:(number | string)[] = [1,2,3,"4",5] //wrap up number and string into one and then create array declaration
const data1:any[] = [1,2,4,"dffg",true]

let pi:3.14 = 3.14 // very strict allocation

let seatAllotment : "aisle" | "middle" | "window"
seatAllotment = "window"
// seatAllotment = "aisle33" // wrong as seatAllotment can be only of three types

export{}