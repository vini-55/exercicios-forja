//Nova Questão 10: Gerando Endereços de E-mail
//Cenário: Você tem uma lista 
// com nomes de usuários para um novo sistema: 
// ["ana.silva", "bruno.costa", "carla.souza"].

//Sua Tarefa: Use .forEach() para percorrer a lista de usuários e, 
// para cada um, criar um endereço de e-mail completo, 
// adicionando o domínio "@https://www.google.com/search?q=empresa.com.br". 
// A mensagem impressa deve ser 
// "O e-mail criado é: 
// [usuario]@https://www.google.com/search?q=empresa.com.br".





const listaEmail = ["ana.silva", "bruno.costa", "carla.souza"];

listaEmail.forEach (function (nome){

let emailCompleto = nome + "@embed.it"

console.log( "E-mail criado! Seu e-mail instituncional é: " +emailCompleto);

});