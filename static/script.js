async function sendMessage() {
  let input = document.getElementById("userInput");

  let message = input.value.trim();

  if (message === "") return;

  let chat = document.getElementById("chatBox");

  chat.innerHTML += `
        <div class="user">
            ${message}
        </div>
    `;

  input.value = "";

  chat.innerHTML += `
        <div class="bot" id="loading">
            Typing...
        </div>
    `;

  chat.scrollTop = chat.scrollHeight;

  const response = await fetch("/chat", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      message: message,
    }),
  });

  const data = await response.json();

  document.getElementById("loading").remove();

  chat.innerHTML += `
        <div class="bot">
            ${data.reply}
        </div>
    `;

  chat.scrollTop = chat.scrollHeight;
}
