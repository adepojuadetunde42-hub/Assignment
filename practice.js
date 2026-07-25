//data types in javascript
const name = "Adepoju";
const age = 15;
const isStudent = true;
console.log(typeof(name));
console.log(typeof(age));
console.log(typeof(isStudent));

let shoppingList = ['milk', 'bread', 'eggs', 'cheese'];
console.log(typeof(shoppingList));

//arithmetic operators
let num1 = 22;
let num2 = 9;
console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 % num2);

let a = 17;
let b = 5;
console.log(a % b); 

let price = 1500;
let discount = 200;
const finalPrice = price - discount;
console.log(finalPrice);

//comparison operators
let x = 10;
let y = "10";
console.log(x == y); //equal to
console.log(x === y); //strictly equal to

let score = 75;
console.log(score >= 50); //greater than or equal to

//logical operators
let hasTicket = true;
let hasId = false;
console.log(hasTicket && hasId); 
console.log(hasTicket || hasId); 

//mini project
let password = "1234";
let correctPassword = "1234";
console.log(password === correctPassword);//strictly equal to

let budget = 5000;
let itemPrice = 1200;
console.log(itemPrice <= budget && budget > 0);
