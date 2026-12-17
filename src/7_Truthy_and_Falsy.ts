/*
TypeScript considers some values as "falsy". 
When evaluated inside a boolean expression, they will act as false. 
Here are a few examples of falsy variables in TypeScript:

- false
- 0
- NaN (the "not a number" value)
- "" (an empty string)
- [] (an empty array)
- null
- undefined


All other values will be considered "truthy", meaning that when evaluated as a boolean expression, they will act as true.
*/

/*
The || (logical OR) operator can be used to select the first non-falsy value.
*/
const bananas = 3;
const apples = 0;

// will be set to 3 since bananas is truthy
const numberOfBananasOrApples = bananas || apples;
console.log(numberOfBananasOrApples); // 3

const oranges = 0;
const pears = 4;

// will be set to 4 since oranges is falsy
const numberOfOrangesOrPears = oranges || pears;
console.log(numberOfOrangesOrPears); // 4

/*
Using the double not operator combination (!!)

To force a variable into it's boolean representation from either truthy 
or falsy to either true or false, use !! as follows:
*/
const bananasCount = 3;
const applesCount = 0;

// will be set to true since bananasCount is greater than zero
const atLeastOne = !!bananasCount || !!applesCount;
console.log(atLeastOne); // true

/*
The logical not operator forces TypeScript to turn the variable into a boolean value, 
and using it twice will flip the condition to true if it is truthy and false otherwise.
*/


/*
The nullish coalescing operator (??)
TypeScript allows to return a "fallback" value if the left side of the operator is either null or undefined. 
It is similar to using the logical OR operator || but will choose the right value only if the left side is either null or undefined, 
whereas the || operator will choose the left side only if the value is truthy.
*/
const orangesCount = 0;
const pearsCount = 3;

// will be set to 0 since oranges is a number
const applesOrOranges = orangesCount ?? pearsCount;
console.log(applesOrOranges); // 0

// will be set to 3 since apples is falsy
const numberOfOrangesCountOrPearsCount = orangesCount ?? pearsCount;
console.log(numberOfOrangesCountOrPearsCount); // 3


/*
Exercise:
Select the first number from the variables a, b, and c which is not null or undefined.

const a = null;
const b = undefined;
const c = 7;

// write your code here

console.log(first);
*/
const a = null;
const b = undefined;
const c = 7;

const first = a ?? b ?? c;
console.log(first); // 7
