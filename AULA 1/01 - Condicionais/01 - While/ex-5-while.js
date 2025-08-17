//Questão 5: A Bateria do Robô Aspirador
//Cenário: Um robô aspirador começa com a bateria em 100%. 
// A cada "ciclo de limpeza", ele perde 5% de bateria. 
// O robô deve continuar limpando enquanto tiver bateria, 
// mas ele também para imediatamente se o sensor dele indicar 
// que ficou preso (uma condição que pode ou não acontecer).
//Sua tarefa: Aqui a CONDIÇÃO é dupla. 
// O que precisa ser verdade para ele continuar limpando?


let bateria = 100;
let preso = false;

while (bateria > 0 && !preso) {

bateria = bateria - 5;

} 

console.log ("A bateria acabou... voltando para a base.");