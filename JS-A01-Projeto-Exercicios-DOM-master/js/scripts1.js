// seleciona os elementos do DOM
const botao = document.getElementById("btnEnviar");// botão para enviar a quantidade de imagem
const formulario = document.getElementById("frmRegistro");// formulário
const mensagemErro = document.getElementById("erro");// onde aparece as mensagens de erro
botao.addEventListener("click", () => { // adiciona o clique ao botão
    mensagemErro.style.display = "none"; // esconde a mensagem de erro
    mensagemErro.innerHTML = ""; // limpa a mensagem de erro

    const data = document.getElementById("inData").value; // obtém o valor do campo data
    const cliente = document.getElementById("inCli").value; // obtém o valor do campo cliente
    const telefone = document.getElementById("inFone").value; // obtém o valor do campo telefone
    const email = document.getElementById("inMail").value; // obtém o valor do campo email
    const produto = document.getElementById("inProd").value; // obtém o valor do campo produto
    const quantidade = parseInt(document.getElementById("inQtd").value); // obtém o valor do campo quantidade
    const valorUnitario = parseFloat(document.getElementById("inVal").value); // obtém o valor do campo valor unitário

    let erros = []; // array para armazenar as mensagens de erro

    // validação dos campos
    if (!data) {
        erros.push("O campo data não pode estar vazio!");
    }
    if (!cliente || cliente.length < 5) {
        erros.push("O campo nome do cliente deve conter pelo menos 5 caracteres!");
    }
    if (!telefone || telefone.length < 5) {
        erros.push("O campo telefone deve conter pelo menos 5 caracteres!");
    }
    if (!email || email.length < 5) {
        erros.push("O campo e-mail deve conter pelo menos 5 caracteres!");
    }
    if (!produto || produto.length < 5) {
        erros.push("O campo nome do produto deve conter pelo menos 5 caracteres!");
    }
    if (isNaN(quantidade) || quantidade <= 0) {
        erros.push("O campo quantidade deve ser um número positivo!");
    }
    if (isNaN(valorUnitario) || valorUnitario <= 0) {
        erros.push("O campo valor unitário deve ser um número positivo!");
    }

    // se houver erros, exibe a mensagem de erro
    if (erros.length > 0) {
        mensagemErro.style.display = "block"; // mostra a mensagem de erro
        mensagemErro.innerHTML = erros.join("<br>"); // exibe as mensagens de erro
    }});
    function mostrarMensagemErro(mensagem) {
        mensagemErro.style.display = "block"; // mostra a mensagem de erro
        mensagemErro.innerHTML = mensagem; // exibe a mensagem de erro

}