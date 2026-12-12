//  Primitive 

// 7 types : String, Number, Boolean, Null, Undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

const bigNumber = 3456565245454565421n





// Reference (Non-Primitive)

// Arrays, Objects, Functions

const heroes = ["shaktiman", "naagraj", "doga"]

let myObj = {
    name: "abhinav",
    age: 22,


}

const myFunction = function(){
    console.log("Hello World");
    
}

console.log(typeof anotherId);

// ++++++++++++++++++++++++++++++++++++++++++++++

// Stack Memory(copy) (Primitive), Heap Memory(original/reference) (Non-Primitive)

let myYoutubeName = "abhinavgamingdotcom"

let anotherName = myYoutubeName
anotherName = "abhinavdotcom"

console.log(anotherName);
console.log(myYoutubeName);


let userOne = {
    email: "user@google.com",
    upi: "user@ybl.com"
}

let userTwo = userOne

userTwo.email = "abhinav@google.com"

console.log(userOne.email);
console.log(userTwo.email);





