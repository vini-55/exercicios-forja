// Exercício 2
// Objetivo: Criar uma função que converte Celsius para Fahrenheit.

// Fórmula: A conversão de Celsius para Fahrenheit é (Celsius * 9/5) + 32.

// Tarefa:

// Crie uma variável chamada celsius e atribua a ela um valor de sua escolha (ex: 25).

// Crie uma função chamada celsiusParaFahrenheit que recebe um parâmetro, celsius.

// Dentro da função, aplique a fórmula de conversão.

// A função deve retornar o valor em Fahrenheit.

// Chame a função passando sua variável celsius como argumento.

// Armazene o resultado da chamada da função em uma nova variável, por exemplo, fahrenheit.

// Exiba o valor de fahrenheit no console.




// Fórmula: A conversão de Celsius para Fahrenheit é (Celsius * 9/5) + 32.



var celsius = 0;


function conversaoTemperatura (celsius){

  resultado = celsius*9/5 +32;

  return resultado;


}

var temperaturaFahrenheit = conversaoTemperatura (10);

console.log ("Em Fahrenheit a temperatura é: " + temperaturaFahrenheit);