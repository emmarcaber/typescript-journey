/*

The keyof type operator works with object types to create a string 
or numeric literal union of its keys.

The typeof type operator queries the type of a value, 
allowing you to refer to it in various places.
*/
let person = {name: "Alice", age: 28};
type Person = typeof person; // Person is { name: string; age: number; }
type PersonKeys = keyof Person; // PersonKeys is "name" | "age"

/*
Exercise:
Create a function that updates a property's value in an object, 
given the object, a property key, and a new value.

function updateProperty<T>(obj: T, key: keyof T, value: any): T {
    // Your code here
    return obj;
}
console.log(updateProperty({name: "Alice", age: 28}, "name", "Bob"));
*/
function updateProperty<T>(obj: T, key: keyof T, value: any): T {
    obj[key] = value;
    return obj;
}

const personObject = {name: "Alice", age: 28};
console.log(updateProperty(personObject, "name", "Bob")); // { name: 'Bob', age: 28 }   