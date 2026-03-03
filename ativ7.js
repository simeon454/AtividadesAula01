const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite o valor do raio: ', (raio) => {
    rl.question('Digite o perimetro: ', (perimetro) => {

    let n1 = Number(raio);
    let n2 = Number(perimetro);

console.log ("Area: " + (n1 * n1 * 3.14159));
console.log ("Perimetro: " + (n2));

rl.close();
});
});