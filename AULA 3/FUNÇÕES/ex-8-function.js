// Exercício 8

// Objetivo: Criar uma função que retorna um status de acesso a 

// um sistema com base na idade e se o usuário está logado.

let idade = 0;
let login = true;

function GetStatus (idade, login){


if (idade >=18){
  if (login){
  return "Login Autorizado.";
} else {
    return "Faça o Login.";
  }
}

else {
    return "O acesso é permitido apenas para maiores de 18 anos."
  }
}

let acesso = GetStatus (16, true);

console.log (acesso);


