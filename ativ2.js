const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

r1.question('Digite o valor 1', (valor1) => {
r1.question('Digite o valor 2', (valor2) => {

let n1 = Number(valor1);
let n2 = Number(valor2);

console.log ("\nResultado das quatro operações:");
console.log ("Soma: " + (n1 + n2));
console.log("subtração: " + (n1 - n2));
console.log("Multiplicação " + (n1 * n2));

})
})