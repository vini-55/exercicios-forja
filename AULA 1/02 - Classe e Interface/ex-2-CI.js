//📝 Exercício 2: O Poder da Interface (Um para Muitos)
//O objetivo aqui é ver a grande vantagem de uma interface: como um único "contrato" pode ser seguido por várias classes, cada uma do seu jeito.

//Cenário: Imagine o sistema de caixa de uma loja online. 
// O sistema precisa aceitar diferentes formas de pagamento.

//Sua Tarefa:

//A Interface (O Contrato):

//Crie uma interface chamada FormaDePagamento.

//Qual é a única ação essencial que TODA 
// e qualquer forma de pagamento (seja cartão, Pix, boleto) 
// precisa ser capaz de fazer para que a compra seja concluída?

//(Dica: a ação provavelmente precisa saber o valor da compra).

//As Classes (As Implementações):

//Agora, crie DUAS classes diferentes que implementam 
// a interface FormaDePagamento:

//CartaoDeCredito

//Pix

//A Descrição:

//Para cada classe, descreva como ela realiza 
// a ação de pagamento de maneira completamente diferente da outra.

//Pense no processo real:

//O que um CartaoDeCredito faz? (Verifica limite? 
// Comunica com o banco? Permite parcelas?)

//O que o Pix faz? (Gera QR Code? A confirmação é instantânea?)

//Este exercício é a chave para entender por que 
// as interfaces são tão usadas. 
// Pense na lógica 






//Interface

class FormaDePagamento {

IniciarPinPad () {
}

EfetuarTransação () {
}


RealizarCancelamento () {
}


ReimprimirComprovante () {
}


};

//Classe PIX
class PIX extends FormaDePagamento {


IniciarPinPad () { 

console.log ("Pinpad iniciado com Partner_Token, username e password!")

}

EfetuarTransação () {

console.log ("Gerado o QR code no Pinpad, efetue a leitura e pagamento!")

}


RealizarCancelamento () {

console.log ("Informe o txID da transação, em seguida envie e sua transação será cancelada.")

}

ReimprimirComprovante () {

console.log ("Informe o txID da transação que quer imprimir o comprovante de pagamento, em seguida envie e seu cupom será impresso.")

}

};

//Classe TEF
class TEF extends FormaDePagamento {


IniciarPinPad () { 

console.log ("Pinpad iniciado com Partner_Token e Código de Verificação da Adquirente!")

}

EfetuarTransação () {

console.log ("Transação enviada ao pinpad, insira ou aproxime seu cartão e digite sua senha!")

}


RealizarCancelamento () {

console.log ("Informe o NSU da transação, em seguida envie e sua transação será cancelada.")

}

ReimprimirComprovante () {

console.log ("Informe o NUS da transação que quer imprimir o comprovante de pagamento, em seguida envie e seu cupom será impresso.")

}

};