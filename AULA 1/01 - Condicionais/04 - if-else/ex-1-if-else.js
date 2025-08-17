//Exercício 1: Verificador de Idade para Votação
//Crie um programa que receba a idade de uma pessoa 
// e informe se ela já pode votar.
// Lembre-se que a idade mínima para votação é 16 anos.


const idade = [17, 29, 13, 22, 30, 14, 25, 18, 27, 12];

idade.forEach (function (maior){

if (maior >= 16){
console.log ("Apto para votar");
}
else{
console.log ("Menor de idade");
}
});

