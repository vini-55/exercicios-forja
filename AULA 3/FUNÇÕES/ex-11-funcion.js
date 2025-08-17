// Exercício 11

// Objetivo: Crie uma função que retorna a última letra de uma string.


let word = "";


function lastChar (word){

    let wordLength = word.length;
    
    let calculation = word [wordLength -1];
    
    return calculation;
}

let response = lastChar("Dimple");

console.log ("A última letra da palavra " +word+ " é: " + response);
