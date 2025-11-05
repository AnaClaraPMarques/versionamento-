let saldo = 0;
const LIMITE_DIARIO = 1500;
let totalSacadoHoje = 0;
let logado = false; // Agora controla o acesso

function entrar() {
    const senha = document.getElementById("jessicalinda123").value;
    const mensagemLogin = document.getElementById("mensagemLogin");

    if (senha === "jessicalinda123") {
        logado = true;
        mensagemLogin.textContent = "✅ Login feito com sucesso! Você pode usar o caixa.";
    } else {
        logado = false;
        mensagemLogin.textContent = "❌ Senha incorreta. Tente novamente.";
    }
}

function consultarSaldo() {
    const mensagem = document.getElementById("mensagem");

    if (!logado) {
        mensagem.textContent = "Faça o login antes de consultar o saldo.";
        return;
    }

    mensagem.textContent = "Seu saldo atual é R$ " + saldo.toFixed(2);
}

function depositar() {
    const campoValor = document.getElementById("valor");
    const mensagem = document.getElementById("mensagem");
    const valor = parseFloat(campoValor.value);

    if (!logado) {
        mensagem.textContent = "Você precisa fazer login antes de depositar.";
        return;
    }

    if (isNaN(valor) || valor <= 0) {
        mensagem.textContent = "Digite um valor válido para depósito.";
    } else {
        saldo += valor;
        mensagem.textContent = "Depósito de R$ " + valor.toFixed(2) + " realizado com sucesso!";
    }

    campoValor.value = "";
}

function sacar() {
    const campoValor = document.getElementById("valor");
    const mensagem = document.getElementById("mensagem");
    const valor = parseFloat(campoValor.value);

    if (!logado) {
        mensagem.textContent = "Você precisa fazer login antes de sacar.";
        return;
    }

    if (isNaN(valor) || valor <= 0) {
        mensagem.textContent = "Digite um valor válido para saque.";
    } else if (valor > saldo) {
        mensagem.textContent = "Saldo insuficiente para sacar R$ " + valor.toFixed(2) + ".";
    } else if (totalSacadoHoje + valor > LIMITE_DIARIO) {
        mensagem.textContent = "Você atingiu o limite diário de R$ " + LIMITE_DIARIO + ".";
    } else {
        saldo -= valor;
        totalSacadoHoje += valor;
        mensagem.textContent = "Saque de R$ " + valor.toFixed(2) + " realizado com sucesso!";
    }

    campoValor.value = "";
}
