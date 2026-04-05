"use strict";
// union is a combination of many data types so avoid use of any -> data type
Object.defineProperty(exports, "__esModule", { value: true });
var score = 33; // union of two data type
score = 44;
score = "44";
var hitesh = { name: "hitesh", id: 101 };
hitesh = { username: "hitesh", id: 101 };
function getDbId(id) {
    if (typeof id === "string")
        id = id.toUpperCase();
    console.log("Db id is ".concat(id));
}
getDbId(3);
getDbId("qwe");
// arrray 
var num = [1, 2, 3, 4];
var name = ["sdef", "frgr"];
var data = [1, 2, 3, "4", 5]; //wrap up number and string into one and then create array declaration
var data1 = [1, 2, 4, "dffg", true];
var pi = 3.14; // very strict allocation
var seatAllotment;
seatAllotment = "window";
