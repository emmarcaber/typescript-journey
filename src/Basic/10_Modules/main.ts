/*
Once the math module is defined, you can use it from another module 
in the same directory as follows:
*/
import { add } from "./math.ts";
import Component from "./Component.ts";

console.log(add(2, 3));
console.log(Component());

/*

TypeScript allows you to name imports. This is useful if you've already defined a variable 
in a local scope and you still want to import a variable from another module.

import { add as notMyAdd } from './math';
import NotMyComponent from './Component';

function add(x: number, y: number): number {
    return x + y;
}

function Component(): string {
    return "hello!";
}

This example refers to add for the local implementation 
and notMyAdd as the implementation from math.ts.

Note that importing default values can simply be done 
using any variable name, as shown in the example above.
*/
