
//Monte sua rotina diária em forma lógica, usando:


//Variáveis (ex: clima, horário, humor)

//Condicionais (se estiver atrasado, corro)

//Laços (para cada tarefa do dia, executo)

//Classe (ex: "Sou um Estudante")

//Interface (ex: "Todo Estudante deve estudar, descansar e revisar")



let climaAtual = "Frio";
let horarioAtual = "Pontual";
let humorAtual = "Focado";

//Interface
class Estudante{

Acordar(){
}

Estudar(){
}

Alimentar(){
}

Exercitar(){
}

}
//Classe rotinaSemana

class rotinaSemana extends Estudante {


Acordar (){

console.log ("Despertador toca cedo, bora estudar e trabalhar!!!");

}


Estudar (){

console.log ("Assistir as aulas, anotar, discutir com a IA, fazer todos os exercícios e propor novos exercícios");

}


Alimentar(){

console.log("Seguir a dieta, comer nos horários e quantidade certos, beber a quantidade certa de água.");

}


Exercitar(){

console.log("Ir para a academia e evoluir nos treinos.");

}

}

