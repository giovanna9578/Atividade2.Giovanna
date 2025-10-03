document.getElementById("feedbackForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Coleta dos dados
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const mensagem = document.getElementById("mensagem").value;

  // Simples validação
  if (nome && email && mensagem) {
    alert(`Obrigado pelo seu feedback, ${nome}!`);
    this.reset(); // Limpa o formulário
  } else {
    alert("Por favor, preencha todos os campos.");
  }
});
