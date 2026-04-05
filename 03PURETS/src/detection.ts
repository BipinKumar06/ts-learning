function detectType(val: number | string | number[]) {
    if (typeof val === 'string') {
        return val.toLowerCase()
    }
    if (typeof val === 'number') {
        return val + 3
    }
    let ans = 0
    return val.forEach(element => {
        ans += element
    });
    return ans
}

function provideId(id: string | null) {
    if (!id) {
        console.log("Please provide id")
        return
    }
    return id.toLowerCase()
}

function printAll(strs: string | string[] | null) {
    if (strs) {
        if (typeof strs === "object") {
            for (const s of strs) {
                console.log(s)
            }
        }
        else if (typeof strs === "string") {
            console.log(strs)
        }
    }
}


// The in operator Narrowing

interface User1 {
    name: string,
    email: string
}

interface Admin1 {
    name: string,
    email: string,
    isAdmin: boolean
}

function isAdminAccount(account: Admin1 | User1) {
    if ("isAdmin" in account) {
        return account.isAdmin
    }
    return false
}

// Instanceof and Type Predicates

function logValue(x: Date | string) {
    if (x instanceof Date) {
        console.log(x.toUTCString())
    }
    else {
        console.log(x.toUpperCase())
    }
}

type Fish = { swim: () => void };
type Bird = { fly: () => void };

function isFish(pet: Fish | Bird): pet is Fish {
    return (pet as Fish).swim !== undefined
}

function getFood(pet: Fish | Bird) {
    if (isFish(pet)) {
        pet
        return "fish food"
    }
    else {
        pet
        return "bird food"
    }
}




//////Discriminated unions and Exhaustiveness checking with never

interface Circle {
    kind: "circle",
    radius: number
}
interface Square {
    kind: "square",
    side: number
}
interface Rectangle {
    kind: "rectangle",
    length: number,
    width: number
}

type Shape = Circle | Square | Rectangle

function getTrueShape(shape: Shape) {
    if (shape.kind === "circle") {
        return Math.PI * shape.radius ** 2;
    }
    else if (shape.kind === "square") {
        return shape.side * shape.side;
    }
    else {
        return shape.length * shape.width;
    }
}

// or 
function getArea(shape: Shape) {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "square":
            return shape.side ** 2;
        case "rectangle":
            return shape.length * shape.width
        default:
            const _defaultForShape: never = shape;
            return _defaultForShape;
    }
}

