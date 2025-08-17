//Nova Questão 5: Calculando Descontos
//Cenário: Durante uma promoção, uma loja resolveu dar R$ 5,00 
// de desconto em todos os produtos de uma certa categoria. 
// Você tem a lista de preços originais: [20, 35, 50, 15, 80].

//Sua Tarefa: Use .forEach() para percorrer cada preço da lista. 
// Para cada um, calcule o preço final (subtraindo 5) 
// e imprima a mensagem: "O preço original era R$ [preço original], 
// com desconto ficou R$ [preço final]".


const precoProdutos = [20, 35, 50, 15, 80];

precoProdutos.forEach (function (preco) {

let novoPreco = preco -5;

console.log ("O novo preço desse produto é: " +novoPreco);

});