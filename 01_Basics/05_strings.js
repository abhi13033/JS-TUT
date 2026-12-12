const name = "abhinav"
const repoCount = 35

// console.log(name + repoCount + " Value");

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName =  new String('abhinavhc')

// console.log(gameName[0]);
// console.log(gameName.__proto__);

// console.log(gameName.length);
// console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('c'));

const newString = gameName.substring(0, 4)
console.log(newString);


const anotherString = gameName.slice(-8, 4)
console.log(anotherString);

const newStringOne = "   abhinav   "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://abhinav.com/abhinav%20srivastava"

console.log(url.replace('%20', '-'))
console.log(url.includes('sundar'))

console.log(gameName.split('-'));
