//Questão 3: Verificador de Estoque

//Cenário: Você tem uma lista de produtos e suas quantidades: 
// [25, 8, 40, 5].

//Sua Tarefa: Use um laço (forEach ou for...of) 
// para percorrer a lista. Para cada quantidade, 
// verifique: se a quantidade for menor ou igual a 10, 
// imprima "Estoque baixo: [quantidade] unidades.". 
// Senão, imprima "Estoque OK: [quantidade] unidades.".




const listaProdutos = [25, 8, 40, 5];

listaProdutos.forEach (function (estoque){

if (estoque<=10){

console.log ("Estoque baixo: " +estoque+ " unidades.");
}

else {

console.log ("Estoque OK: " +estoque+ " unidades.");
}

});