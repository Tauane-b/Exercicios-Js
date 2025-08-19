// Pegando os elementos
const btn = document.getElementById("button");
const adviceId = document.getElementById("advice-id");
const adviceText = document.getElementById("advice-text");

// Função para buscar conselho da API
async function getAdvice() {
  try {
    const response = await fetch("https://api.adviceslip.com/advice", { cache: "no-cache" });
    if (!response.ok) {
      throw new Error("Erro na requisição da API");
    }

    const data = await response.json();

    // Atualizando os elementos HTML
    adviceId.innerText = `ADVICE #${data.slip.id}`;
    adviceText.innerText = `"${data.slip.advice}"`;

  } catch (error) {
    console.error("Erro:", error);
    adviceText.innerText = "Ops! Não foi possível carregar um conselho.";
  }
}

// Chama um conselho assim que a página carrega
getAdvice();

// Adiciona o evento de clique ao botão
btn.addEventListener("click", getAdvice);
