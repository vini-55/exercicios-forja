//Questão 10: O Desafio Clássico "FizzBuzz"

//Este é um famoso quebra-cabeça de programação. 
// O objetivo é "contar" de 1 a 20, 
// mas seguindo regras especiais para certos números.

//Cenário: Você precisa avaliar todos os números de 1 a 20.

//Sua Tarefa:

//Use um laço for para percorrer os números de 1 até 20.

//Dentro do laço, use uma estrutura if / else if / else 
// para verificar as seguintes regras para cada número:

//Se o número for divisível por 3 E por 5 ao mesmo tempo, 
// imprima a palavra "FizzBuzz".

//Senão, se o número for divisível apenas por 3, imprima a palavra "Fizz".

//Senão, se o número for divisível apenas por 5, imprima a palavra "Buzz".

//Senão (se não for divisível nem por 3 nem por 5), imprima o próprio número.

//Dicas:

//Lembre-se do operador de resto da divisão: %. 
// (Ex: numero % 3 === 0 verifica se é divisível por 3).

//Lembre-se do operador E: &&.

//Dica de Mestre: A ordem das suas verificações if 
// é muito importante! 
// Você deve verificar o caso mais específico ("FizzBuzz") primeiro.



for (let  i = 1; i<=20; i++){

if (i % 3 === 0 && i%5 === 0){

console.log("FizzBuzz");

}

else if (i % 3 === 0){

console.log("Fizz");

}

else if ( i % 5 === 0){

console.log("Buzz");

}

else {

console.log(i);

}

}