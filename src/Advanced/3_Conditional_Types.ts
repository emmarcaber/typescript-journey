/*
Conditional types help in expressing types in relation to other types, 
particularly in generic types. It has the syntax T extends U ? X : Y.
*/
type TypeName<T> = 
    T extends string ? "string" :
    T extends number ? "number" :
    T extends boolean ? "boolean" :
    "object";

/*
Exercise:
Define a type function IsString<T> that checks if a given type is string. 
If it is, it should return "Yes", otherwise "No".

type IsString<T> = // Your code here
*/
type IsString<T> = T extends string ? "Yes" : "No";

function testCheckType<T>(value: T): IsString<T> {
    console.log(typeof value === "string" ? "Yes" : "No");
    return value as IsString<T>;
}

console.log(testCheckType("Hello")); // Output: "Yes"
console.log(testCheckType(42)); // Output: "No"