
// =================================
// VALIDAÇÃO DO NOME
// =================================

// Campo nome
const nome = document.getElementById("nome");
const erroNome = document.getElementById("erro-nome");

// Função para validar nome
function validarNome() {

  const valorNome = nome.value.trim();

  // Verifica se o campo está vazio
  if (valorNome === "") {
    erroNome.textContent = "Campo obrigatório.";
    return false;
  }

  // Nome preenchido
  erroNome.textContent = "";
  return true;
}

// Verifica o nome quando a pessoa sai do campo
nome.addEventListener("blur", validarNome);


// =================================
// VALIDAÇÃO DO SEXO
// =================================

// Campo sexo
const sexo = document.getElementById("sexo");
const erroSexo = document.getElementById("erro-sexo");

// Função para validar sexo
function validarSexo() {

  // Verifica se alguma opção foi selecionada
  if (sexo.value === "") {
    erroSexo.textContent = "Selecione uma opção.";
    return false;
  }

  // Opção selecionada
  erroSexo.textContent = "";
  return true;
}

// Verifica o sexo quando a pessoa altera a seleção
sexo.addEventListener("change", validarSexo);


// =================================
// VALIDAÇÃO DA DATA DE NASCIMENTO
// =================================

// Campo data de nascimento
const nascimento = document.getElementById("nascimento");
const erroNascimento = document.getElementById("erro-nascimento");

// Função para validar data de nascimento
function validarNascimento() {

  const valorNascimento = nascimento.value;

  // Verifica se o campo está vazio
  if (valorNascimento === "") {
    erroNascimento.textContent = "Campo obrigatório.";
    return false;
  }

  // Separa ano, mês e dia (input type="date" entrega no formato AAAA-MM-DD)
  const partes = valorNascimento.split("-");

  if (partes.length !== 3) {
    erroNascimento.textContent = "Data de nascimento inválida.";
    return false;
  }

  const ano = Number(partes[0]);
  const mes = Number(partes[1]);
  const dia = Number(partes[2]);

  // Cria objeto Date no fuso local para checar se a data existe de fato (ex.: evita 31/02)
  const dataInformada = new Date(ano, mes - 1, dia);

  const dataExiste =
    dataInformada.getFullYear() === ano &&
    dataInformada.getMonth() === mes - 1 &&
    dataInformada.getDate() === dia;

  if (!dataExiste || ano < 1900) {
    erroNascimento.textContent = "Data de nascimento inválida.";
    return false;
  }

  // Compara com a data de hoje (zerando as horas para comparar apenas dia/mês/ano)
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  if (dataInformada > hoje) {
    erroNascimento.textContent = "Por favor, informe uma data de nascimento igual ou anterior à data atual.";
    return false;
  }

  // Data de nascimento válida
  erroNascimento.textContent = "";
  return true;
}

// Verifica a data de nascimento quando a pessoa sai do campo
nascimento.addEventListener("blur", validarNascimento);


// =================================
// VALIDAÇÃO DO E-MAIL
// =================================

// Campo e-mail
const email = document.getElementById("email");
const erroEmail = document.getElementById("erro-email");

// Função para validar e-mail
function validarEmail() {

  const valorEmail = email.value.trim();

  // Verifica se o campo está vazio
  if (valorEmail === "") {
    erroEmail.textContent = "Campo obrigatório.";
    return false;
  }

  // Verifica formato básico com @ e domínio (ex.: nome@email.com)
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regexEmail.test(valorEmail)) {
    erroEmail.textContent = "Insira um e-mail válido.";
    return false;
  }

  // E-mail válido
  erroEmail.textContent = "";
  return true;
}

// Verifica o e-mail quando a pessoa sai do campo
email.addEventListener("blur", validarEmail);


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
// VALIDAÇÃO DOS TERMOS
// =================================

// Checkbox dos termos
const termos = document.getElementById("termos");
const erroTermos = document.getElementById("erro-termos");

// Função para validar os termos
function validarTermos() {

  // Verifica se os termos foram aceitos
  if (!termos.checked) {
    erroTermos.textContent = "Você precisa aceitar os termos para continuar.";
    return false;
  }

  // Termos aceitos
  erroTermos.textContent = "";
  return true;
}

// Verifica os termos quando a pessoa marca ou desmarca
termos.addEventListener("change", validarTermos);


// =================================
// ENVIO DO FORMULÁRIO
// =================================

const formulario = document.getElementById("form-desafio");

formulario.addEventListener("submit", function(event) {

  // Impede a página de recarregar
  event.preventDefault();

  // Executa todas as validações
  const nomeValido = validarNome();
  const nascimentoValido = validarNascimento();
  const cpfValido = validarCPF();
  const sexoValido = validarSexo();
  const emailValido = validarEmail();
  const telefoneValido = validarTelefone();
  const termosValidos = validarTermos();

  // Verifica se todos os campos estão corretos
  if (
    nomeValido &&
    nascimentoValido &&
    cpfValido &&
    sexoValido &&
    emailValido &&
    telefoneValido &&
    termosValidos
  ) {
    alert("Todos os campos estão válidos!");
  }

});
