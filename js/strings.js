// Task 1
const firstName = "Prasun";
const lastName = "Shrestha";
const city = "Bhaktapur";
console.log(firstName + " " + lastName + " lives in " + city + ".");

// Task 2
console.log(`${firstName} ${lastName} lives in ${city}.`);

// Task 3
const fullName = "Prasun Shrestha";
console.log(fullName.length);
// Answer: Yes, the space counts as a character, so "Prasun Shrestha" has 15 characters (6 + 1 space + 8).

// Task 4
const doubleQuoted = "Hello";
const singleQuoted = 'Hello';
const backtickString = `Hello`;
console.log(typeof doubleQuoted);
console.log(typeof singleQuoted);
console.log(typeof backtickString);

// Task 5
let message = "Welcome";
message += " to";
message += " Techspire";
console.log(message);

// Task 6
console.log("10" + 5);
console.log("10" - 5);
console.log(Number("10") + 5);
// Prediction: "105", 5, 15
// Explanation: "+" with a string joins (concatenates), so "10" + 5 gives "105".
// "-" only works on numbers, so JavaScript converts "10" to a number and gives 5.

// Task 7
const studentName = "Prasun Shrestha";
const rollNumber = "TSCPS186983";
const semester = "I";
const college = "Techspire";
console.log(`Name: ${studentName} | Roll No: ${rollNumber} | Semester: ${semester} | College: ${college}`);

// Task 8
const itemName = "Notebook";
const itemPrice = 150;
console.log(`You bought a ${itemName} for Rs. ${itemPrice}`);
console.log(`Price after delivery: Rs. ${itemPrice + 20}`);

// Bonus
console.log(fullName.toUpperCase());
console.log(fullName.toLowerCase());
