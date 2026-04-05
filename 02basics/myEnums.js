"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var seatChoice;
(function (seatChoice) {
    seatChoice[seatChoice["AISLE"] = 10] = "AISLE";
    seatChoice["MIDDLE"] = "Middle";
    seatChoice["WINDOW"] = "Window";
})(seatChoice || (seatChoice = {}));
var hcSeat = seatChoice.AISLE;
console.log(hcSeat);
