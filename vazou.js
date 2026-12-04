
(() => {

  const campo = document.getElementById("vazou-senha");
  const botao = document.getElementById("vazou-botao");
  const resultado = document.getElementById("vazou-resultado");
  const detalhe = document.getElementById("vazou-detalhe");

  async function verificarVazamento() {

    const senha = campo.value;

    resultado.textContent = "";
    detalhe.textContent = "";

    if (!senha) {
      resultado.textContent = "Digite uma senha de exemplo.";
      return;
    }

    resultado.textContent = "Consultando...";
    botao.disabled = true;

    try {

      // Calcula o SHA-1 da senha no navegador

      const dados = new TextEncoder().encode(senha);
      const hashBuffer = await crypto.subtle.digest("SHA-1", dados);

      const hash = Array.from(new Uint8Array(hashBuffer))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("")
        .toUpperCase();

      // Separa o prefixo e o restante do hash

      const prefixo = hash.slice(0, 5);
      const sufixo = hash.slice(5);

      // Envia somente os cinco primeiros caracteres

      const resposta = await fetch(
        "https://api.pwnedpasswords.com/range/" + prefixo,
        { headers: { "Add-Padding": "true" } }
      );

      if (!resposta.ok) {
        throw new Error("Falha na consulta");
      }

      const texto = await resposta.text();
      const linhas = texto.split(/\r?\n/);

      let quantidade = 0;

      // Compara os resultados localmente

      for (const linha of linhas) {

        const [finalHash, total] = linha.split(":");

        if (finalHash === sufixo) {
          quantidade = Number(total);
          break;
        }
      }

      if (quantidade > 0) {

        resultado.style.color = "#fb7185";

        resultado.textContent =
          "Atenção! Essa senha já vazou.";

        detalhe.textContent =
          "Encontrada " +
          quantidade.toLocaleString("pt-BR") +
          " vezes na base de vazamentos.";

      } else {

        resultado.style.color = "#4ade80";

        resultado.textContent =
          "Senha não encontrada na base de vazamentos.";

        detalhe.textContent =
          "Isso não garante que a senha seja segura.";
      }

    } catch (erro) {

      resultado.style.color = "#fb7185";

      resultado.textContent =
        "Erro ao consultar. Verifique sua conexão.";

      console.error(erro);

    } finally {

      botao.disabled = false;

    }
  }

  botao.addEventListener("click", verificarVazamento);

})();
