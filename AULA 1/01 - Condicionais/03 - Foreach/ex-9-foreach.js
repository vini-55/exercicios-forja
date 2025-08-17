//Questão 9: Comprimentos das Palavras

//Cenário: Crie um array com algumas palavras: 
// ["casa", "carro", "bicicleta", "sol"].

//Sua Tarefa: Use .forEach() para imprimir, para cada palavra, 
// a frase: "A palavra '[palavra]' tem [X] letras.". 
// (Dica: uma string tem uma propriedade chamada .length).




const listaPalavra = ["casa", "carro", "bicicleta", "sol"];

listaPalavra.forEach (function (palavra) { 

console.log ("A palavra " +palavra+ " tem " + palavra.length + " letras.")

});