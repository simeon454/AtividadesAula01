const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite a nota1: ', (nota1) => {
 rl.question('Digite a nota2:', (nota2) => {
  rl.question('Digite a nota3: ', (nota3) => {
   rl.question('O resultado é: ' + resultado)

let media = Number(nota1) + Number(nota2) + Number(nota3) / Number(resultado);

console.log ("Média: " + nota1 + nota2 + nota3 + media);

rl.close();

});
});
});