// Questão 2: Verificação de Nota

//Cenário: Crie uma variável nota com a nota final de um aluno (de 0 a 10). 
// A média para aprovação é 7.

//Sua Tarefa: Se a nota for maior ou igual a 7, 
// imprima "Aprovado! Parabéns!". 
// Senão, imprima "Reprovado. Estude mais um pouco.".




const listaNotas = [6, 9, 9, 8, 7, 10, 8, 9];

let totalNotas = 0;

listaNotas.forEach( function (nota){

totalNotas = totalNotas + nota


});

if (totalNotas/8 >= 7){

console.log ("Parabéns, você foi aprovado na matéria!")

}

else{

console.log("Infelizmente foi reprovado, vai se sair melhor próximo semestre!")

};