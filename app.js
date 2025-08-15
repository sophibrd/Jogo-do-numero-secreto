let listaNumSorteados = [];
let numeroMaximo = 100;
let numeroSecreto = gerarNumeroAleatorio();
let tentativa = 1;

console.log(numeroSecreto);

function exibirTextonaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}


function exibirMensagemInicial(){
    exibirTextonaTela("h1", "Jogo do numero secreto");
exibirTextonaTela("p", "Escolha um numero entre 1 e " + numeroMaximo);

}

exibirMensagemInicial()

function verificarChute(){
    let chute = document.querySelector("input").value;
    console.log( chute == numeroSecreto);
    if(chute == numeroSecreto){
        let palavraTentativas = tentativa == 1 ? " tentativa!!" : " tentativas!!";
        let mensagemTentativas = "Parabéns!! Voce acertou em " + tentativa + palavraTentativas;
        exibirTextonaTela("h1", mensagemTentativas);
        exibirTextonaTela("p", "O número secreto era " + numeroSecreto);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else if (chute == numeroSecreto - 1 || chute == numeroSecreto + 1){
        exibirTextonaTela("h1", "Quase lá!!");
        exibirTextonaTela("p", "O número secreto é muito próximo de " + chute);
        tentativa++;
        limparCampo();

    }else if (chute > numeroSecreto){
        exibirTextonaTela("H1", "Errou!!");
        exibirTextonaTela("p", "O número secreto é menor que " + chute);
        tentativa++;
        limparCampo();
    } else{
        exibirTextonaTela("H1", "Errou!!");
        exibirTextonaTela("p", "O número secreto é maior que " + chute);
        tentativa++;
        limparCampo();
    }

 }

function gerarNumeroAleatorio(){
    let numeroEscolhido = parseInt(Math.random() * numeroMaximo + 1);
    let tamanhoLista = listaNumSorteados.length

    if(tamanhoLista == numeroMaximo){
        listaNumSorteados = []
    }
    if(listaNumSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    } else{
        listaNumSorteados.push(numeroEscolhido)
        console.log(listaNumSorteados)
        return numeroEscolhido;
    }

}

function limparCampo(){
    chute = document.querySelector("input");
    chute.value = "";

}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativa = 1;
    exibirMensagemInicial();
    document.getElementById("reiniciar").setAttribute("disabled", true);


}