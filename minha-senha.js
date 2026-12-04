
// Elementos da interface

const tamanho = document.getElementById("minha-tamanho");
const maiusculas = document.getElementById("minha-maiusculas");
const numeros = document.getElementById("minha-numeros");
const simbolos = document.getElementById("minha-simbolos");

const resultado = document.getElementById("minha-resultado");
const statusSenha = document.getElementById("minha-status");

const botaoGerar = document.getElementById("minha-gerar");
const botaoCopiar = document.getElementById("minha-copiar");

let senhaGerada = "";

// Sorteia uma posição usando aleatoriedade criptográfica

function sortearIndice(limite) {
  const valores = new Uint32Array(1);
  const maximo = Math.floor(4294967296 / limite) * limite;

  do {
    crypto.getRandomValues(valores);
  } while (valores[0] >= maximo);

  return valores[0] % limite;
}

// Função responsável por gerar a senha

function gerarSenha() {

  const quantidade = Number(tamanho.value);

  senhaGerada = "";
  resultado.textContent = "";
  statusSenha.textContent = "";

  // Validação do tamanho

  if (!Number.isInteger(quantidade) ||
      quantidade < 8 || quantidade > 64) {

    statusSenha.textContent =
      "Escolha um tamanho inteiro entre 8 e 64.";

    return;
  }

  // Conjuntos de caracteres

  let caracteres = "abcdefghijklmnopqrstuvwxyz";

  if (maiusculas.checked) {
    caracteres += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  }

  if (numeros.checked) {
    caracteres += "0123456789";
  }

  if (simbolos.checked) {
    caracteres += "!@#$%&*?-_";
  }

  // Geração da senha

  for (let i = 0; i < quantidade; i++) {

    const indice = sortearIndice(caracteres.length);

    senhaGerada += caracteres[indice];
  }

  resultado.textContent = senhaGerada;

  statusSenha.textContent =
    "Senha gerada com sucesso!";
}

// Função responsável por copiar a senha

async function copiarSenha() {

  if (senhaGerada === "") {
    statusSenha.textContent =
      "Gere uma senha primeiro!";
    return;
  }

  try {

    await navigator.clipboard.writeText(senhaGerada);

    statusSenha.textContent =
      "Senha copiada com sucesso!";

  } catch (erro) {

    statusSenha.textContent =
      "Não foi possível copiar. Copie manualmente.";
  }
}

// Eventos dos botões

botaoGerar.addEventListener("click", gerarSenha);

botaoCopiar.addEventListener("click", copiarSenha);
