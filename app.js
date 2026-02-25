/*alert("Hello, World");
confirm("waywa");
prompt("ez gg");

var a="Ahla lila";
console.log("La valeur de a est " + a); // La valeur de a est undefined

console.log("La valeur de b est " + b); // La valeur de b est undefined
var b="Ahla ness"; // La déclaration de la variable est "remontée" (hoisting)
console.log(`toute de la chaine ${a} ${b}`);
let x, y;
console.log("La valeur de x est " + x); // signale une exception ReferenceError

console.log("La valeur de y est " + y); // La valeur de y est undefined

if (true) {
var z = 2020;
}
console.log(z); // z vaut 2020

if (true) {
let y = 'Hello! !';

console.log(y); // Uncaught ReferenceError: y is not defined
}
*/
var nom = "Hello World";
len=nom.length;
console.log(len); // Affiche "Hello World"
console.log(nom.charAt(1)); // Affiche "H"
console.log(nom.charCodeAt(1)); 
console.log(nom.slice(3)); 
console.log(nom.slice(1, 4));
console.log(nom.slice(-3));
console.log(nom.substring(1,4));
console.log(nom.indexOf("l"));
console.log(nom.lastIndexOf("l"));
