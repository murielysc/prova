// Script para alternar o estado da lâmpada
const botao = document.getElementById("btnEnviar");// botão para alternar a lâmpada
const lampada = document.getElementById("lampada");// imagem da lâmpada
let ligada = false; // jeito q ta no início (lampada apagada)
botao.addEventListener("click", () => { //  clique no botão
    if (ligada) { // se a lâmpada estiver ligada
        lampada.src = "img/apagada.jpg"; // muda a imagem para apagada
        botao.textContent = "Acender"; //muda o texto do botão para acender
    } else { // se a lâmpada tiver apagada
        lampada.src = "img/acesa.jpg"; // muda a imagem para acesa
        botao.textContent = "Apagar"; // muda o texto do botão para apagar
    }
    ligada = !ligada; // inverte o estado da lâmpada
});