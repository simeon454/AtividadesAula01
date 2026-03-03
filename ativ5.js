const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

r1.question('Digite a base: ', (base) => {
    
r1.question('Digite a altura:', (altura) => {

let area = Number(base) * Number(altura);

console.log ("Area do retangulo: " + area);

rl.close();

});
});