//Questão 4: Par ou Ímpar

//Cenário: Você quer verificar os números de 1 a 10.

//Sua Tarefa: Use um laço for para contar de 1 a 10. 
// Para cada número, verifique se ele é par ou ímpar 
// e imprima a mensagem correspondente.

//Dica: Um número é par se o resto da sua divisão por 2 for igual a 0. 
// O operador para "resto da divisão" em JavaScript é o % (módulo). 
// Ex: 5 % 2 resulta em 1.


for (let conta = 1; conta<=10; conta++){

if (conta%2 == 0){

console.log(conta + " é um número par");
}

else { 

console.log(conta + " é um número impar");
}

}