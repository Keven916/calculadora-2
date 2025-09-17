const tela = document.getElementById('tela');

function adicionar(valor) {
    tela.value += valor;
}

function limparTela() {
    tela.value = '';
}

function calcular() {
    try {
        const resultado = eval(tela.value);
        tela.value = resultado;
    } catch (e) {
        tela.value = 'Erro';
    }
}