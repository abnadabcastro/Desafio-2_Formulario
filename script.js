
// =================================
// VALIDAÇÃO DO CPF
// =================================

// Campo CPF
const cpf = document.getElementById("cpf");
const erroCpf = document.getElementById("erro-cpf");

// Permite somente números e limita a 11 dígitos
cpf.addEventListener("input", function () {
  cpf.value = cpf.value.replace(/\D/g, "").slice(0, 11);
});

// Função para validar CPF
function validarCPF() {

  const valorCPF = cpf.value;

  // Verifica se o campo está vazio
  if (valorCPF === "") {
    erroCpf.textContent = "Campo obrigatório.";
    return false;
  }

  // Verifica se possui 11 números
  if (valorCPF.length !== 11) {
    erroCpf.textContent = "CPF inválido.";
    return false;
  }

  // Verifica se todos os números são iguais
  if (/^(\d)\1{10}$/.test(valorCPF)) {
    erroCpf.textContent = "CPF inválido.";
    return false;
  }

  // Separa os números do CPF
  const numeros = valorCPF.split("").map(Number);

  // Calcula o primeiro dígito verificador
  let soma = 0;

  for (let i = 0; i < 9; i++) {
    soma += numeros[i] * (10 - i);
  }

  let resto = (soma * 10) % 11;

  if (resto === 10) {
    resto = 0;
  }

  if (resto !== numeros[9]) {
    erroCpf.textContent = "CPF inválido.";
    return false;
  }

  // Calcula o segundo dígito verificador
  soma = 0;

  for (let i = 0; i < 10; i++) {
    soma += numeros[i] * (11 - i);
  }

  resto = (soma * 10) % 11;

  if (resto === 10) {
    resto = 0;
  }

  if (resto !== numeros[10]) {
    erroCpf.textContent = "CPF inválido.";
    return false;
  }

  // CPF válido
  erroCpf.textContent = "";
  return true;
}

// Verifica o CPF quando a pessoa sai do campo
cpf.addEventListener("blur", validarCPF);


// =================================
// VALIDAÇÃO DO TELEFONE
// =================================

// Campo telefone
const telefone = document.getElementById("telefone");
const erroTelefone = document.getElementById("erro-telefone");

// Permite somente números e limita a 11 dígitos
telefone.addEventListener("input", function () {
  telefone.value = telefone.value.replace(/\D/g, "").slice(0, 11);
});

// Função para validar telefone
function validarTelefone() {

  const valorTelefone = telefone.value;

  // Verifica se o campo está vazio
  if (valorTelefone === "") {
    erroTelefone.textContent = "Campo obrigatório.";
    return false;
  }

  // Verifica se possui 10 ou 11 números
  if (valorTelefone.length !== 10 && valorTelefone.length !== 11) {
    erroTelefone.textContent = "Telefone inválido.";
    return false;
  }

  // Telefone válido
  erroTelefone.textContent = "";
  return true;
}

// Verifica o telefone quando a pessoa sai do campo
telefone.addEventListener("blur", validarTelefone);


// =================================
// ENVIO DO FORMULÁRIO
// =================================

const formulario = document.getElementById("form-desafio");

formulario.addEventListener("submit", function(event) {

  // Impede a página de recarregar
  event.preventDefault();

  // Executa as validações
  const cpfValido = validarCPF();
  const telefoneValido = validarTelefone();

  // Verifica se os dois campos estão corretos
  if (cpfValido && telefoneValido) {
    alert("CPF e telefone válidos!");
  }

});
