//Questão 10: Juntando Dinheiro para um Jogo

//Cenário: Você quer muito comprar um jogo novo que custa R$ 150,00.
// Você consegue guardar R$ 10,00 toda semana. 
// Você precisa continuar guardando dinheiro 
// até atingir o valor necessário para comprar o jogo.


let porquinho = 0;
let mesada = 10;
let jogoNovo = 150;
let semana = 0;

while (porquinho<jogoNovo){

porquinho = porquinho + mesada;
semana = semana +1;

console.log("Semana: " +semana + " Falta: " +(jogoNovo-porquinho)+ " reais para comprar seu jogo novo");
}

console.log("Você tem o dinheiro para comprar seu jogo novo!");