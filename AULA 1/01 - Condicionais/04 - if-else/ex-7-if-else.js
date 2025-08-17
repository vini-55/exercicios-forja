//Questão 7: Nível do Jogo

//Cenário: Um jogador tem uma pontuacao. 
// Se a pontuação for maior que 1000 pontos, ele sobe para o "Nível 2".

//Sua Tarefa: Verifique a pontuacao. 
// Se for maior que 1000, imprima "Uau! Você avançou para o Nível 2!". 
// (Não precisa de else aqui).





const scoreAll = [812, 1193, 845, 901, 1107, 987, 1032, 1176, 859, 928, 1200, 874, 1083, 946, 800];

scoreAll.forEach (function (score){

if (score>1000){

console.log("Uau! Você avançou para o nível 2!");
}

});

