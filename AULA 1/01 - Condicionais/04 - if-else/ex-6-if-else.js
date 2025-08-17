//Questão 6: Frete Grátis

//Cenário: Crie uma variável valorDaCompra. 
// A loja oferece frete grátis para compras acima de R$ 200,00.

//Sua Tarefa: Se o valorDaCompra for maior que 200, 
// imprima "Parabéns! Você ganhou frete grátis!". 
// Senão, imprima "Frete: R$ 15,00".




const shoppingList = [88.90, 300, 120, 45.50, 1200, 455];

let free = "frete grátis!"
let pay = "R$15,00"

shoppingList.forEach (function (send){

if (send>200){

console.log("Parabéns! Você ganhou " + free)}

else {

console.log("Frete: "+pay);
}


});