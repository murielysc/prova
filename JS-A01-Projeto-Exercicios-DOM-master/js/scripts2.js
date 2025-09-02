// seleciona os elementos do DOM
const botao = document.getElementById("btnEnviar");// botão para enviar a quantidade de imagem
const canvas = document.getElementById("canvas");// onde as imagens serão exibidas
const inputQtdImg = document.getElementById("inQtdImg");// input para a quantidade de imagens
botao.addEventListener("click", () => { // adiciona o clique ao botão
    const quantidade = parseInt(inputQtdImg.value); // obtém a quantidade de imagens do input
    canvas.innerHTML = "";  // apaga as imagens 
    
    // limpa o canvas antes de adicionar novas imagens
    for (let i = 0; i < quantidade; i++) { // loop para adicionar as imagens
        const img = document.createElement("img"); // cria um elemento de imagem
        img.src = "img/computador.png"; // define a fonte da imagem
        img.className = "imagens"; // adiciona uma classe para estilização
        canvas.appendChild(img); // adiciona a imagem ao canvas
    }
});
