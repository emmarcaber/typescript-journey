/*
In TypeScript, you can define a type that can be one of several types using a union type. 
This is beneficial when an entity can reasonably be one of several types.
*/
type StringOrNumber = string | number;

const stringOrNumber: StringOrNumber = "Any String"; // Valid
const anotherStringOrNumber: StringOrNumber = 42; // Valid

console.log(stringOrNumber, anotherStringOrNumber);

/*
Intersection types allow you to combine multiple types into one, 
enabling objects to have properties of all intersected types.
*/
type Name = { name: string };
type Age = { age: number };
type Person = Name & Age; // Person is { name: string; age: number; }

const name: Name = { name: "Alice" }; // Valid
const age: Age = { age: 28 }; // Valid
const person: Person = { name: "Alice", age: 28 }; // Valid

console.log(name, age, person);

/*
Exercise:
Define a union type named Vehicle which can be either Car or Bike. 
The Car type has properties type and doors, while the Bike type has properties type 
and hasBell. Create a function that takes a Vehicle as an argument 
and returns whether it's a Car or Bike.

type Car = { type: "car", doors: number };
type Bike = { type: "bike", hasBell: boolean };

type Vehicle = Car | Bike;

function identifyVehicle(vehicle: Vehicle): string {
    // Your code here
    return "";
}

console.log(identifyVehicle({ type: "bike", hasBell: true }));
*/
type Car = { type: "car"; doors: number };
type Bike = { type: "bike"; hasBell: boolean };

type Vehicle = Car | Bike;

function identifyVehicle(vehicle: Vehicle): string {
  return vehicle["type"]; // or vehicle.type, since both Car and Bike have a type property
}

console.log(identifyVehicle({ type: "bike", hasBell: true }));
