class parquimetro {
    constructor(){
        this.tabelaDePrecos = [
            {valorMinimo: 3.00, tempo: 120},  // 2 horas
            {valorMinimo: 1.75, tempo: 60}, // 1 hora
            {valorMinimo: 1.00,  tempo: 30}  // 30 minutos
        ];
    }

    calcular(valorInserido){
       // Validar se o valor é menor que o mínimo absoluto (R$ 1,00)
        if (valorInserido < 1.00) {
            return { erro: "Valor insuficiente" };
        }

        // Encontrar a regra que se aplica
        for (let regra of this.tabelaDePrecos) {
            if (valorInserido >= regra.valorMinimo) {
                const troco = valorInserido - regra.valorMinimo;
                return {
                    tempo: regra.tempo,
                    troco: troco.toFixed(2)
                };
            }
        }
    }

    // Função para exibir o resultado no HTML
    exibirResultado(tempo, troco) {
        const displayTempo= document.getElementById("displayTempo"); //Pega o elemento do HTML
        const displayTroco = document.getElementById("displayTroco");

        displayTempo.innerText = tempo + ' minutos'; //Escreve o tempo
        displayTroco.innerText = 'R$ ' + troco; //Escreve o troco
    }
}

const meuParquimetro = new parquimetro();

const botao = document.getElementById("btnCalcular");


// Adiciona o evento de clique ao botão
botao.addEventListener('click', () => {
    const campoValor = document.getElementById("inputValor");
    const valorInserido = parseFloat(campoValor.value);

    const resultado = meuParquimetro.calcular(valorInserido);

    if (resultado.erro) {
        document.getElementById('mensagemErro').innerText = resultado.erro;
    } else {
        meuParquimetro.exibirResultado(resultado.tempo, resultado.troco);
        document.getElementById('mensagemErro').innerText = '';
    }
});