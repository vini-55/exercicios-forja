//Questão 6: Lista de Tarefas Numerada

//Cenário: Você tem uma lista de tarefas a fazer: 
// ["Estudar JavaScript", "Fazer o almoço", "Limpar o quarto", "Ler um livro"]

//Sua Tarefa: Use .forEach() para imprimir a lista de forma numerada. 
// A saída deve ser:

//Estudar JavaScript

//Fazer o almoço
//... e assim por diante.

//Dica: A função do .forEach() pode receber um segundo parâmetro,
//  o index, que é a posição do item na lista (começando em 0). 
// Exemplo: lista.forEach( function(item, index) { ... } ).

const lista = ["Estudar JavaScript", "Fazer o almoço", "Limpar o quarto", "Ler um livro"];

console.log ("Minha lista de tarefas:");



lista.forEach ( function (item, index) {

console.log ( (index+1) + ". " + item);

});