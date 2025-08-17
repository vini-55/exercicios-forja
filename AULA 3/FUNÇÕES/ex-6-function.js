// Exercício 6

// Objetivo: Criar uma função que determine se uma pessoa é maior de idade.


let idade = 0;

function verificar (idade){


    if (idade>18){
      return "Maior";
    }
    else{
      return "Menor";
    }
}

let verificarMaioridade = verificar (19);

console.log (verificarMaioridade);