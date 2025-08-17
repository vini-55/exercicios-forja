//Questão 8: Desafio do Acumulador: Gerador de Hashtags
//Cenário: Você tem uma lista de tags (etiquetas) sobre um post de tecnologia 
// em um array. A lista é: 
// ["javascript", "programação", "frontend", "dev"]

//Sua Tarefa: Use o padrão do acumulador com .forEach() 
// para criar uma única string que contenha todas essas palavras 
// como hashtags (com um # antes de cada uma e um espaço entre elas).

//Objetivo Final: A saída no console, após o laço, 
// deve ser a string: #javascript #programação #frontend #dev 

//(Dica: Sua variável acumuladora deve começar como uma string vazia: 
// let hashtags = "";)

//A lógica é a mesma do exemplo da frase. Pense nos 3 passos:

//Iniciar a string (a "folha em branco").

//Percorrer a lista e, a cada volta, atualizar a string adicionando o #, 
// a palavra e um espaço.

//Mostrar o resultado final após o laço.




const hash = ["javascript", "programação", "frontend", "dev"];

let lista = "";

hash.forEach (function (tag) {

lista = lista + "#" + tag +  " ";

});

console.log ("Suas hashtags são: " +lista);