/*
Functions in TypeScript can have typed parameters and return values.

The function add receives two numbers and returns a number. The function defines the types of the parameters 
and its return value using the : operator.
*/
function add(a: number, b: number): number {
    return a + b;
}


/*
Arrow functions can also have typed parameters and return values. In this example, the arrow function multiply receives two numbers and returns a number.
*/
const multiply = (a: number, b: number): number => {
    return a * b;
}

/*
Arrow functions in TypeScript differ from regular functions when used in objects 
- they do not manipulate the this value and use the same scope as the parent function. 
However - this trait should not conern you if you are not using objects in TypeScript.

Arrow functions also support a shorter form - if the function is an expression and not a code block denoted using curly braces, 
it will return that expression as the output of the function.
*/
const divide = (a: number, b: number): number => a / b;

console.log(add(5, 3)); // Output: 8
console.log(multiply(5, 3)); // Output: 15
console.log(divide(6, 3)); // Output: 2