"use strict";
const score = [];
const names = [];
function identityOne(val) {
    return val;
}
function identityTwo(val) {
    return val;
}
function identtityThree(val) {
    return val;
}
const s = identtityThree("demo");
console.log(s);
function identityFour(val) {
    return val;
}
class Bottle1 {
    constructor(brand, type) {
        this.brand = brand;
        this.type = type;
    }
}
console.log(identityFour(new Bottle1("def", 121)));
console.log(identityFour(new Bottle1("def", 121)));
//  Generice in Arrays and Arrow Functions
function getSearchProducts(products) {
    // do some database operations
    const myIndex = 3;
    return products[myIndex];
}
const getMoreSearchProducts = (products) => {
    // do some database operations
    const myIndex = 4;
    return products[4];
};
function anotherFunction(val1, val2) {
    return {
        val1, val2
    };
}
console.log(anotherFunction(3, { connection: "sfg", username: "dg", password: "gtrf" }));
class Sellable {
    constructor() {
        this.cart = [];
    }
    addToCart(product) {
        this.cart.push(product);
    }
}
