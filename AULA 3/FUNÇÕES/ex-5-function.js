// Exercício 5

// Objetivo: Criar uma função que calcula o preço final de um produto com desconto.


let preco = 0;
let desconto = 0;

function calculoPreco (preco, desconto){

  let calculo = preco - preco * desconto/100;

  return calculo;
}


let precoFinal = calculoPreco (200, 10);

console.log (precoFinal);
