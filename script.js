const imeisBloqueados = [
  "12345678901234", // exemplo bloqueado
  "98765432109876",
  "11112222333344",
  "09876543211234",
  "21903847562039"
];

const imeisLiberados = [
  "55556666777788", // exemplo liberado
  "99990000111122",
  "86345604123456",
  "10293847561029",
  "89043278943563"
];

// Evento de submissão do formulário
document.querySelector("form").addEventListener("submit", function (event) {
  event.preventDefault();

  const imeiInput = document.getElementById("imei");
  const imei = imeiInput.value.trim();
  const tbody = document.querySelector("tbody");
  const dataAtual = new Date().toLocaleString("pt-BR");

  let resultado = "";
  let responsavel = "";

  // Verificação de formato
  if (imei.length !== 14 || isNaN(imei)) {
    alert("Por favor, digite um IMEI válido com 14 números.");
    return;
  }

  // Lógica de verificação
  if (imeisBloqueados.includes(imei)) {
    resultado = "Bloqueado por roubo/furto";
    responsavel = "Operadora XYZ";
  } else if (imeisLiberados.includes(imei)) {
    resultado = "Aparelho liberado";
    responsavel = "Operadora XYZ";
  } else {
    resultado = "IMEI não encontrado";
    responsavel = "N/A";
  }

  // Atualiza a tabela com o resultado da consulta
  tbody.innerHTML = `
    <tr>
      <td>${imei}</td>
      <td>${resultado}</td>
      <td>${dataAtual}</td>
      <td>${responsavel}</td>
    </tr>
  `;

  // Limpa o campo de entrada
  imeiInput.value = "";
});
