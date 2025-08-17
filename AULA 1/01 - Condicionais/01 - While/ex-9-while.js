//Questão 9: Esvaziando a Caixa d'Água

//Cenário: 
// Uma caixa d'água de 1000 litros abastece uma casa. 
// A cada dia que passa, a casa consome 50 litros de água. 
// O processo continua até a caixa ficar completamente vazia.

let caixaDagua = 1000
let consumoDia = 50

while (caixaDagua>0){

console.log("A capacidade da sua caixa d'agua hoje está em " + caixaDagua+ " Litros.");

caixaDagua = caixaDagua - consumoDia;

}

console.log("Você está sem água na caixa d'agua.");