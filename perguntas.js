document.addEventListener("DOMContentLoaded", () => {
  const textarea = document.getElementById("pergunta");
  const button = document.getElementById("enviar");

  const webhookURL = "https://discord.com/api/webhooks/1459247469903740968/8nXvA43zCWMXa3-MsiGTR6LUgqF8_wvlYxvTx-ERJLo7U1U_WUZ6865Awv5ZYI7IE6A1";

  button.addEventListener("click", async () => {
    const pergunta = textarea.value.trim();

    if (!pergunta) {
      alert("Escreve algo primeiro né bobocaa...");
      return;
    }

    button.disabled = true;
    button.innerText = "Enviando...";

    try {
      await fetch(webhookURL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username: "Perguntas da minha princesa 🤍",
          embeds: [
            {
              title: "💭 Sua princesa enviou uma pergunta pra você",
              description: pergunta,
              color: 0x9b7cff, 
              footer: {
                text: "Enviado com carinho"
              },
              timestamp: new Date().toISOString()
            }
          ]
        })
      });

      textarea.value = "";
      alert("Pergunta enviada com carinho 🤍");
    } catch (error) {
      alert("Algo deu errado, tente novamente...");
      console.error(error);
    } finally {
      button.disabled = false;
      button.innerText = "Enviar pergunta 🤍";
    }
  });
});