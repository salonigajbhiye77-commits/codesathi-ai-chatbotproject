const API_KEY = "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";

async function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value.trim();

  if (!message) return;

  addMessage(message, "user");
  input.value = "";

  const lowerMessage = message.toLowerCase();

  // Custom responses
  if (/who (made|created|create) you|your creator/.test(lowerMessage)) {
    addMessage("Saloni created me! 👩‍💻", "bot");
    return;
  }

  if (/who are you/.test(lowerMessage)) {
    addMessage("I am CodeSathi AI, your coding assistant! 🤖", "bot");
    return;
  }

  if (/tell me about saloni|(saloni information|who is saloni)/.test(lowerMessage)) {
    addMessage(
      "Saloni is a passionate BTech IT student skilled in frontend, AI, and DSA. She builds innovative projects and participates in hackathons! 💻✨",
      "bot"
    );
    return;
  }

  addMessage("Typing...", "bot");

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + API_KEY,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://codesathi-ai.netlify.app", // replace with your link
        "X-Title": "CodeSathi AI"
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a helpful coding assistant. Answer programming and study-related questions clearly."
          },
          {
            role: "user",
            content: message
          }
        ]
      })
    });

    const data = await response.json();

    // Remove typing
    const typingMsg = document.querySelector(".bot:last-child");
    if (typingMsg) typingMsg.remove();

    // Error handling
    if (!response.ok) {
      addMessage("⚠️ API Error: " + (data.error?.message || "Try again later"), "bot");
      console.log(data);
      return;
    }

    if (!data.choices || !data.choices[0]) {
      addMessage("⚠️ No response from AI.", "bot");
      console.log(data);
      return;
    }

    addMessage(data.choices[0].message.content, "bot");

  } catch (error) {
    const typingMsg = document.querySelector(".bot:last-child");
    if (typingMsg) typingMsg.remove();

    addMessage("⚠️ Network error. Please check your internet.", "bot");
    console.error(error);
  }
}

// Add message to UI
function addMessage(text, sender) {
  const chatBox = document.getElementById("chat-box");
  const msg = document.createElement("div");

  msg.className = sender;
  msg.innerText = text;

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}