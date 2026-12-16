/*
Basic Types in TypeScript:
    - number: For numeric values.
    - string: For textual data.
    - boolean: For true/false values.
    - any: A wildcard type that can be anything.
    - arrays: For collections of values, denoted by Type[] or Array<Type>.
*/

let name : string = "John"; // string type
let sampleNumber : number = 25; // number type
let isStudent : boolean = true; // boolean type
let hobbies : string[] = ["Reading", "Gaming", "Coding"]; // array of strings

let stringOrNumber = "this is a string"; // inferred as string
console.log(typeof stringOrNumber); // string


/*
Union Types:
    Union types allow a variable to hold more than one type. 
    You can define a union type using the pipe (|) symbol.
*/
let numberOrNull : number | null;

// these assignments will work
numberOrNull = 3;
numberOrNull = null;

// this is not allowed in TypeScript
// numberOrNull = "invalid assignment"; // Error: Type 'string' is not assignable to type 'number | null'.


// Declaring Variables

/*
Using let:
    When you use let, you're telling TypeScript that the variable may change its value over time.
*/
let age: number = 25;
age = 26;

/*
Using const:
    With const, the variable must be initialized at the time of declaration, and it cannot be reassigned later. 
    This is useful for values that should not change throughout the application.
*/
const pi: number = 3.14;
// pi = 3.14159; // Error: Cannot assign to 'pi' because it is a constant.


// Types

/*
Number: 
    All numbers in TypeScript are floating-point values. 
    These can be integers, decimals, etc.
*/
let decimal: number = 6; // integer
let hex: number = 0xf00d;
let binary: number = 0b1010;
let octal: number = 0o744;

/*
String:
    Represents a sequence of characters. TypeScript, like JavaScript, uses double quotes (") or single quotes (') to surround string data.
*/
let color: string = "blue";
color = 'red'; // Both single and double quotes are acceptable.

/*
Boolean:
    The most basic datatype is the simple true/false value.
*/
let isDone: boolean = false;

/*
Any:
    It can be any type of value. It is useful when you don't want to write a specific type, 
    but its use should be limited to when you really don't know what type there will be.
*/
let notSure: any = 4;
notSure = "maybe a string instead";
notSure = false;


/*
Exercise:
Given the provided code, identify the errors in variable declarations based on TypeScript types and fix them.

let count: number = "five";
const isActive: boolean = 1;
let items: number[] = 10;
console.log(count, isActive, items);
*/

let count: number = 5;
const isActive: boolean = true;
let items: number[] = [10];
console.log(count, isActive, items);