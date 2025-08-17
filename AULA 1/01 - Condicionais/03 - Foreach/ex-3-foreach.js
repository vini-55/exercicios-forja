//Questão 3: Aumentando Preços

//Cenário: Você tem uma lista com os preços de alguns produtos: 
// [10.50, 25.00, 8.75, 40.00].

//Sua Tarefa: Use .forEach() para percorrer a lista e, 
// para cada preço, calcule e imprima o valor com um aumento de 10%. 
// A mensagem pode ser, por exemplo, "O novo preço é R$ [valor]".



const listaDePreco = [10.50, 25.00, 8.75, 40.00];

listaDePreco.forEach (function (ajuste) {

let resultado = 1.1* ajuste;

console.log("O novo preço é R$ " +resultado);

});