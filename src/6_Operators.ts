/*
Operators in TypeScript are fundamental elements that allow you to perform various operations on your data. 
This can range from simple arithmetic calculations to more complex logical evaluations and comparisons. 
Understanding these operators is essential to writing robust and efficient TypeScript code.
*/


/*
Arithmetic Operators:
    Arithmetic operators allow you to perform mathematical operations between numbers.
*/

// Addition (+): Adds two numbers together.
const sum = 5 + 3; // 8
console.log(sum); // 8

// Subtraction (-): Subtracts one number from another.
const difference = 10 - 4; // 6
console.log(difference); // 6

// Multiplication (*): Multiplies two numbers.
const product = 7 * 2; // 14
console.log(product); // 14

// Division (/): Divides one number by another.
const quotient = 20 / 5; // 4
console.log(quotient); // 4

// Modulus (%): Returns the remainder of a division operation.
const remainder = 10 % 3; // 1
console.log(remainder); // 1


/*
Logical Operators:
    Logical operators allow you to combine multiple conditions.

    - AND (&&): Returns true if both conditions are true.
    - OR (||): Returns true if at least one condition is true.
    - NOT (!): Inverts the truth value of a condition.
*/
const isHome = true;
const inPajamas = false;
const wantsToEat = false;
const isBored = false;

// I should go outside if I am home, not in pajamas, and 
// either I want to eat or I am bored
const shouldGoOutside = isHome && ! inPajamas && (wantsToEat || isBored);
console.log(shouldGoOutside); // false


/*
Comparison Operators:
    Comparison operators allow you to compare two values.

    - Equal to (==): Checks if two values are equal.
    - Not equal to (!=): Checks if two values are not equal.
    - Strictly equal to (===): Checks if two values are equal and of the same type.
    - Strictly not equal to (!==): Checks if two values are not equal or not of the same type.
    - Greater than (>): Checks if the left value is greater than the right value.
    - Less than (<): Checks if the left value is less than the right value.
    - Greater than or equal to (>=): Checks if the left value is greater than or equal to the right value.
    - Less than or equal to (<=): Checks if the left value is less than or equal to the right value.
*/
const number = 5;
const between = number > 3 && number < 7; // true
console.log(between); // true


/*
Exercise:
    Declare two variables: a initialized to 5 and b initialized to 7. 
    Create a third variable c that stores the result of (a + b) * 3.
*/
const a = 5;
const b = 7;
const c = (a + b) * 3;

console.log(c); // 36