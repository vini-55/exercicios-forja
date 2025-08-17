//Questão 9: Mensagem de Boas-Vindas Personalizada
//Cenário: Em um site, existem dois tipos de usuários: 
// "Normal" e "Premium". 
// Queremos mostrar uma mensagem de boas-vindas diferente para cada um. 
// Crie uma variável tipoDeUsuario e atribua 
// a ela um dos dois valores (ex: "Premium" ou "Normal").

//Sua Tarefa: Verifique o valor da variável tipoDeUsuario.

//Se o tipo for "Premium", 
// imprima "Bem-vindo(a) de volta, usuário Premium! 
// Aproveite seus benefícios exclusivos.".

//Senão (para qualquer outro tipo), 
// imprima "Olá! Considere fazer o upgrade para a 
// versão Premium e aproveitar todos os nossos recursos.".



const userKind = ["Premium", "Normal", "Normal", "Premium", "Normal", "Premium", "Premium", "Normal", "Normal", "Premium"];

userKind.forEach (function (kind){

if (kind==="Premium"){

console.log("Bem-vindo(a) de volta, usuário Premium! Aproveite seus benefícios exclusivos.");
} 
else{

console.log("Olá! Considere fazer o upgrade para a versão Premium e aproveitar todos os nossos recursos.")

}


});