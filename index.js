/**
 * Common JS syntax
 * Uses "require" to import files
 * Cannot contain top level await
 * Synchronous (All modules are loaded before moving on to next line of code)
 * Use .mjs or "type": "module" in package.json to allow import exports in .js extension
 */

const { add, substract } = require("./math");

console.log("Add", add(1, 2));
console.log("Substract", substract(10, 5));
