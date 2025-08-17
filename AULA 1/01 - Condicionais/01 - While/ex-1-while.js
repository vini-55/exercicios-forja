// Questão 1: Enchendo o Tanque do Carro
// Cenário: Você parou em um posto e está usando uma bomba de combustível 
// para encher o tanque do seu carro. 
// A bomba continua injetando gasolina até que o tanque esteja 
// completamente cheio. 
// A cada execução da ação, o nível de gasolina sobe, 
// aproximando-se da capacidade total. 
// Quando o tanque fica cheio, a condição se torna falsa e a bomba para.

let  tanqueDoCarro = 0;
let capacidadeDoTanque = 48;

while (tanqueDoCarro > capacidadeDoTanque)

 {

tanqueDoCarro = tanqueDoCarro +1;

}

console.log(
  "Pronto! O tanque está cheio! Foram colocados " + tanqueDoCarro + " litros."

);

