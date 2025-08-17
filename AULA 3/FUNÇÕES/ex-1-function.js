
// Exercício 1 
// Objetivo: Criar uma função que retorne a área de um retângulo.

// Tarefa:

// Crie uma variável chamada largura e atribua a ela o valor 5.

// Crie outra variável chamada altura e atribua a ela o valor 8.

// Crie uma função chamada calcularAreaRetangulo que recebe dois parâmetros, largura e altura.

// Dentro da função, a área deve ser calculada (largura * altura).

// A função deve retornar o valor da área.

// Chame a função passando as suas variáveis largura e altura como argumentos.

// Armazene o resultado da chamada da função em uma nova variável, por exemplo, areaCalculada.

// Por fim, exiba o valor da areaCalculada no console usando console.log.



var largura = 0;
var altura = 0;

function calcularAreaRetangulo (largura, altura){

resultado = largura*altura;

return resultado;
}

var areaRetangulo = calcularAreaRetangulo(5,5);


console.log(areaRetangulo);