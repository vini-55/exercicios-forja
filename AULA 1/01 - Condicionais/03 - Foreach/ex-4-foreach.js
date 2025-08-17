//Questão 4: Nomes em Maiúsculas

//Cenário: Você tem uma lista de nomes de bandas: 
// ["queen", "metallica", "iron maiden", "nirvana"].

//Sua Tarefa: Use .forEach() para imprimir o nome de cada banda 
// em letras MAIÚSCULAS. 
// (Dica: uma string em JavaScript tem um método chamado .toUpperCase()).




const listaBanda = ["queen", "metallica", "iron maiden", "nirvana"];

listaBanda.forEach (function (banda) {


console.log ("A banda é: " +banda.toUpperCase());


});