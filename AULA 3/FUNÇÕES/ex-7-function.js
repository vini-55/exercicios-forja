// Exercício 7

// Objetivo: Criar uma função que determine qual de dois números é o maior.


let num1 = 0;
let num2 = 0;

function comparacao (num1, num2){

  if (num1 > num2){
    return num1 + " é maior que " + num2;
  }

  else {
    if (num2> num1){
      return num2 + " é maior que " + num1;
    }

  else{
      return num1 + " é igual a " + num2;
    }
  }

}

let resultadoComparacao = comparacao(1,2);

console.log (resultadoComparacao);