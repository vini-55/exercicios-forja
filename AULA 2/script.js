// Exemplo de if e else
debugger;

var aprender = true;
var criarApp;

if (aprender === true) {
         console.log("Consegui criar um app!");
    };

//Novo exemplo de if

var temperaturaHoje = 16;
var temperaturaOntem = 20;

if (temperaturaHoje < temperaturaOntem) {
    console.log("Hoje está mais frio que ontem.");
}

else {
    console.log("Hoje está mais quente que ontem.");
}

// Exemplo de while

while (temperaturaHoje < temperaturaOntem) {
    console.log("A temperatura de hoje ainda é menor que a de ontem.");
    temperaturaHoje++;
}
console.log("A temperatura de hoje é agora " + temperaturaHoje + " graus.");


//Exemplo de for

for (var i=0; i <=10; i++) {
    console.log("Respiração: " + i);
}


// Exemplo de forEach

var numeros = [1, 2, 3, 4, 5];

numeros.forEach( function (cliente){


    console.log("Quantidade de clientes: " + cliente);

});


// Exemplo de forEach com array de objetos

var clientes = [
    {nome: "João", idade: 30},
    {nome: "Maria", idade: 25},
    {nome: "Pedro", idade: 28}
];  

clientes.forEach(function(pessoa) {
    console.log("Nome: " + pessoa.nome + ", Idade: " + pessoa.idade);
});





