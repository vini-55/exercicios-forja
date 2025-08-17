// Objetivo: Criar uma função que retorna a média de três números.


let num1 = 0;
let num2 = 0;
let num3 = 0;

function media3 (num1, num2, num3){

  let calculo = (num1 + num2 + num3)/3;

  return calculo; 
}

let resultado = media3(10, 20, 30);

console.log  (resultado);