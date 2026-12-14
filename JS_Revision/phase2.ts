// console.log(calculateArea(3, 5)); // function is hoisted, so we can call it before it is being declared
// greet("Siva"); // Function expression wont be hoisted, so it throws error
// function calculateArea(length, breadth) {
//   return length * breadth;
// }

// console.log(calculateArea(3, 5));
// console.log(calculateArea(12, 30));
// console.log(calculateArea(8, 5));

/*
____________________________________________________________________________________
                                Function expression
------------------------------------------------------------------------------------
*/

// const greet = function (name) {
//   console.log("Hello " + name);
// };

// greet("Pavan");
/*
____________________________________________________________________________________
                                anonymous function 
------------------------------------------------------------------------------------
*/
// const sayHi = function () {
//   console.log("Hi!");
// }; // it is anonymous function

// sayHi();

// const sayHello = function () {
//   return 20;
// };
// console.log(sayHello());

/*
____________________________________________________________________________________
                                arrow function 
------------------------------------------------------------------------------------
*/
// // Regular function expression
// const add = function (a, b) {
//   return a + b;
// };

// const addition = (a, b) => {
//   return a + b;
// };

// console.log(add(2, 3));
// console.log(addition(2, 3));
// const add = (a, b) => a + b;
// console.log(add(5, 6));

// ____________________________________________________________________________________
//                                         Default parameteres
// ------------------------------------------------------------------------------------
// function greet(name = "Guest") {
//   console.log("Hello ", name);
// }

// greet("Pavan");
// greet("Siva");
// greet();
// ____________________________________________________________________________________
//                                  Rest parameters
// ------------------------------------------------------------------------------------

// function sum(...numbers) {
//   let sum = 0;
//   for (let num of numbers) {
//     sum += num;
//   }
//   console.log("Sum of numbers is ", sum);
// }

// sum(1, 2, 3);
// sum(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
// ____________________________________________________________________________________
//                                  Rest parameters
// ------------------------------------------------------------------------------------
// function add(a, b) {
//   return a + b;
// }

// console.log(add(5)); // NaN  (5 + undefined)
// console.log(add(5, 10, 20)); // 15  (the 20 is ignored)
// ____________________________________________________________________________________
//                              Return values
// ------------------------------------------------------------------------------------
// function checkAge(age) {
//   if (age < 0) return "Invalid age"; // early return
//   if (age >= 18) return "Adult";
//   return "Minor";
// }

// console.log(checkAge(-5)); // "Invalid age"
// console.log(checkAge(20)); // "Adult"
// console.log(checkAge(10)); // "Minor"

// ____________________________________________________________________________________
//                              Functions as first class citizens
// ------------------------------------------------------------------------------------
//Store in a variable
// const sayHi = function () {
//   console.log("Hi");
// };

// //Pass as an argument

// function callTwice(fn) {
//   fn();
//   fn();
// }

// callTwice(sayHi);

// //3. Return function from a function
// function makeGreeter(greeting) {
//   return function (name) {
//     console.log(greeting, " ", name);
//   };
// }

// const helloGreeter = makeGreeter("Helllo");
// helloGreeter("Siva");
// ____________________________________________________________________________________
//                              Functions as callback functions
// ------------------------------------------------------------------------------------
// function processUser(name, callback) {
//   console.log("Adding user: " + name);
//   callback(name);
// }

// function deleteUser(name, callback) {
//   console.log("Deleting user", name);
//   callback(name);
// }

// function greet(name) {
//   console.log("hello ", name);
// }

// function bye(name) {
//   console.log("Bye ", name);
// }

// processUser("Siva", greet);
// deleteUser("Krishna", bye);
// ____________________________________________________________________________________
//                              Recursion
// ------------------------------------------------------------------------------------
// function factorial(n) {
//   if (n < 1) return 1;
//   return n * factorial(n - 1);
// }

// ____________________________________________________________________________________
//                              Arrays
// ------------------------------------------------------------------------------------
// let fruits = ["Apple", "Bananana", "Mango", "Orange"];
// let numbers = [1, 2, 3, 4, 5];
// let person = ["Aman", 25, true, { location: "Hyderabad" }];
// console.log(fruits);
// console.log(numbers);
// console.log(person);

// console.log(fruits[0]);
// console.log(fruits.at(-1));

// let arr = [1, 2, 3, 4, 5];

// arr.splice(2, 0, 99);
// console.log(arr);

// let fruits = ["Apple", "Banana", "Mango", "Orange"];
// console.log(fruits[0]);
// console.log(fruits.at(-1));

// fruits.push("kiwi");
// fruits.unshift("Avacado");
// let last = fruits.pop();
// let first = fruits.shift();
// console.log(last);
// console.log(first);
// fruits.splice(2, 0, "PineApple");
// console.log(fruits);
// console.log(fruits.reverse());
// console.log(fruits.sort());
//--------------------------------------------------Non mutating methods
// let numbers = [11, 12, 13, 14, 15];

// console.log(numbers.slice(1, 4));

// console.log(numbers.concat([6, 7]));

// console.log(numbers.includes(6));

// console.log(numbers.indexOf(3));

// console.log(numbers.indexOf(99));

// console.log(numbers.join("-"));

// numbers.forEach((value, index, array) => console.log(index, value));

// console.log(numbers.map((n) => n * 2));
// console.log(numbers);

// console.log(numbers.filter((n) => n % 2 == 0));

// let sum = numbers.reduce(function (a, acc) {
//   return a + acc;
// }, 0);
// console.log(sum);

// let numbers = [11, 12, 13, 14, 15];
// console.log(numbers.find((n) => n % 2 == 0));
// console.log(numbers.findIndex((n) => n % 2 == 0));
// console.log(numbers.some((n) => n > 14));
// console.log(numbers.every((n) => n > 10));

// let arr = [1, 2, 3, 99, 98];

// let [x, , z, a = 10, b = 20] = arr;
// console.log(x, z, a, b);

// let x = 1,
//   y = 2;

// [x, y] = [y, x];

// console.log(x, y);

// let person = {
//   name: "Siva",
//   age: 40,
//   city: "Hyderbad",
//   isStudent: true,
// };

// console.log(person.name);
// console.log(person["age"]);

// Adding, Updating, Deleting Properties
// let person = {
//   name: "Ram",
//   city: "Hyderabad",
//   isAvailable: true,
// };

// person.age = 25;
// person.city = "Mumbai";
// delete person.name;
// console.log(person);

// let calculator = {
//   add: function (a: number, b: number): number {
//     return a + b;
//   },
// };

// let calculator = {
//   add(a: number, b: number): number {
//     return a + b;
//   },
//   substract(a: number, b: number): number {
//     return a - b;
//   },
// };

// console.log(calculator.add(5, 3));
// console.log(calculator.substract(10, 4));

// let person = {
//   name: "Ram",
//   greet() {
//     return `Hello ${this.name}`; // person.name
//   },
// };

// console.log(person.greet());

// let person = { name: "Aman", age: 25, city: "Bhopal" };

// let { name, age } = person;
// console.log(name, age);

// let { name: fullName, age: myAge, country = "India" } = person;
// console.log(fullName, myAge, country);

let calculator = {
  add(a: number, b: number): number {
    return a + b;
  },
  substract(a: number, b: number): number {
    return a - b;
  },
};
