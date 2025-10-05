/**
 * ESM Syntax (Module)
 * Allows usage of import export
 * Allows top level await
 * Aynschronous (allows top level await)
 */

import { add, substract } from "./math-mjs.mjs";

console.log("Add", add(1, 2));
console.log("Substract", substract(10, 5));
