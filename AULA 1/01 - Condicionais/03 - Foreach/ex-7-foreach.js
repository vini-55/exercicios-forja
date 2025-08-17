//Questão 7: Somando Todos os Pontos

//Cenário: Você tem uma lista de pontos ganhos em várias rodadas de um jogo: 
// [150, 220, 90, 310, 50].

//Sua Tarefa: Use .forEach() para calcular a soma de todos os pontos e, 
// após o laço, imprimir a pontuação total. 
// (Dica: você precisará de uma variável fora do laço para guardar a soma).



const pontoRodada =  [150, 220, 90, 310, 50];

let pontuacaoTotal = 0

pontoRodada.forEach( function (ponto) {

pontuacaoTotal = pontuacaoTotal+ponto

console.log ("Sua pontuação está em: " +pontuacaoTotal);

});


