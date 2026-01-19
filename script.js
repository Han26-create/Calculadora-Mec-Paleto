function calcular() {
  const valor = parseFloat(document.getElementById("valor").value);
  const porcentagem = parseFloat(document.getElementById("porcentagem").value);

  if (isNaN(valor) || isNaN(porcentagem)) {
    document.getElementById("resultado").innerText =
      "Preencha todos os campos corretamente.";
    return;
  }

  const acrescimo = (valor * porcentagem) / 100;
  const total = valor + acrescimo;

  document.getElementById("resultado").innerText =
    `Acréscimo: R$ ${acrescimo.toFixed(2)}\nTotal: R$ ${total.toFixed(2)}`;
}