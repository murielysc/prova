// seleciona os elementos do DOM
const botao = document.getElementById("btnEnviar");// botão para enviar a quantidade de imagem
const inputValorPedido = document.getElementById("inValorPedido");// input para o valor do pedido
const inputPercDesc = document.getElementById("inPercDesc");// input porcentagem de desconto
const inputValDesc = document.getElementById("inValDesc");// input valor do desconto
const inputValFinal = document.getElementById("inValFinal");// input valor líquido do pedido
botao.addEventListener("click", () => { // adiciona o clique ao botão
    const valorPedido = parseFloat(inputValorPedido.value); // obtém o valor do pedido do input
    let percDesc = 0; // inicia a variavel da porcentagem de desconto

    // determina o percentual de desconto com base no valor do pedido
    if (valorPedido >= 2000) {
        percDesc = 1.5;
    } else if (valorPedido >= 1500) {
        percDesc = 1.0;
    } else if (valorPedido >= 1000) {
        percDesc = 0.8;
    } else if (valorPedido >= 500) {
        percDesc = 0.5;
    }

    const valDesc = (percDesc / 100) * valorPedido; // calcula o valor do desconto
    const valFinal = valorPedido - valDesc; // calcula o valor líquido do pedido

    // atualiza os campos de entrada com os valores calculados
    inputPercDesc.value = percDesc.toFixed(2); // define o percentual de desconto com duas casas decimais
    inputValDesc.value = valDesc.toFixed(2); // define o valor do desconto com duas casas decimais
    inputValFinal.value = valFinal.toFixed(2); // define o valor líquido do pedido com duas casas decimais
});