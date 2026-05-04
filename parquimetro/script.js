class Parquimetro {
  constructor(valor) {
    this.valor = valor;
  }

  calcular() {
    if (this.valor < 1.0) {
      return { mensagem: "❌ Valor insuficiente" };
    }

    if (this.valor >= 3.0) {
      return { tempo: 120, troco: this.valor - 3.0 };
    }

    if (this.valor >= 1.75) {
      return { tempo: 60, troco: this.valor - 1.75 };
    }

    return { tempo: 30, troco: this.valor - 1.0 };
  }

  formatarTempo(minutos) {
    const horas = Math.floor(minutos / 60);
    const mins = minutos % 60;

    if (horas > 0) {
      return `${horas}h ${mins}min`;
    }

    return `${mins} minutos`;
  }
}

function calcular() {
  const valorInput = document.getElementById("valor");
  const valor = parseFloat(valorInput.value);
  const saida = document.getElementById("resultado");

  if (isNaN(valor) || valor <= 0) {
    saida.innerText = "⚠️ Digite um valor válido";
    return;
  }

  const parquimetro = new Parquimetro(valor);
  const resultado = parquimetro.calcular();

  if (resultado.mensagem) {
    saida.innerText = resultado.mensagem;
  } else {
    const tempoFormatado = parquimetro.formatarTempo(resultado.tempo);

    saida.innerText =
      `💰 Valor: R$ ${valor.toFixed(2)}\n` +
      `⏱️ Tempo: ${tempoFormatado}\n` +
      `💸 Troco: R$ ${resultado.troco.toFixed(2)}`;
  }
}

function limpar() {
  document.getElementById("valor").value = "";
  document.getElementById("resultado").innerText = "";
}

if (resultado.mensagem) {
  saida.classList.add("erro");
  saida.innerText = resultado.mensagem;
} else {
  saida.classList.remove("erro");

  const tempoFormatado = parquimetro.formatarTempo(resultado.tempo);

  saida.innerText =
    `💰 Valor: R$ ${valor.toFixed(2)}\n` +
    `⏱️ Tempo: ${tempoFormatado}\n` +
    `💸 Troco: R$ ${resultado.troco.toFixed(2)}`;
}