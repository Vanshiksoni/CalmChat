window.onload = function () {
    const userInput = document.getElementById("user-input");
    const sendBtn = document.getElementById("send-btn");
    const chatHistory = document.getElementById("chat-history");
  
    if (!userInput || !sendBtn || !chatHistory) {
      console.error("One or more required DOM elements not found!");
      return;
    }
  
    const bot = new RiveScript();
    bot.loadFile("../RiveScripts/botBrain.rive").then(() => bot.sortReplies()).catch(err => console.error("RiveScript error:", err));
  
    sendBtn.addEventListener("click", async () => {
      const message = userInput.value.trim();
      if (message === "") return;
  
      appendMessage("user", message);
      userInput.value = "";
  
      const thinkingDiv = appendThinking();
  
      try {
        const response = await fetch("http://localhost:5000/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message }),
        });
  
        const data = await response.json();
        removeThinking(thinkingDiv);
        appendMessage("bot", `🤖 CalmAI: ${data.reply}`);
        speak(data.reply);
      } catch (error) {
        console.warn("GPT fallback to RiveScript:", error.message);
        const reply = await bot.reply("local-user", message);
        removeThinking(thinkingDiv);
        appendMessage("bot", `🤖 Offline CalmAI: ${reply}`);
        speak(reply);
      }
    });
  
    function appendMessage(sender, text) {
      const messageDiv = document.createElement("div");
      messageDiv.classList.add("message", sender);
      if (sender === "bot") {
        messageDiv.style.background = "#f0f9ff";
        messageDiv.style.borderLeft = "4px solid #38bdf8";
      }
      messageDiv.textContent = text;
      chatHistory.appendChild(messageDiv);
      chatHistory.scrollTop = chatHistory.scrollHeight;
    }
  
    function appendThinking() {
      const thinkingDiv = document.createElement("div");
      thinkingDiv.classList.add("message", "bot", "thinking");
      thinkingDiv.textContent = "🤖 CalmAI is thinking...";
      thinkingDiv.style.fontStyle = "italic";
      thinkingDiv.style.opacity = "0.7";
      chatHistory.appendChild(thinkingDiv);
      chatHistory.scrollTop = chatHistory.scrollHeight;
      return thinkingDiv;
    }
  
    function removeThinking(div) {
      if (div && chatHistory.contains(div)) {
        chatHistory.removeChild(div);
      }
    }
  
    function speak(text) {
      if (window.speechSynthesis) {
        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = "en-US";
        window.speechSynthesis.speak(speech);
      }
    }
  };
  

  const logo=document.querySelector('.logo');

logo.addEventListener('click',()=>{
    window.location.reload();
})



//OLD RIVE SCRIPT CODE

//   window.onload = function () {
//     const userInput = document.getElementById("user-input");
//     const sendBtn = document.getElementById("send-btn");
//     const chatHistory = document.getElementById("chat-history");
  
//     if (!userInput || !sendBtn || !chatHistory) {
//       console.error("One or more required DOM elements not found!");
//       return;
//     }
  
//     const bot = new RiveScript();
  
//     bot.loadFile("../RiveScripts/botBrain.rive").then(botReady).catch(botNotReady);
  
//     function botReady() {
//       bot.sortReplies();
//     }
  
//     function botNotReady(err) {
//       console.error("Error loading botBrain.rive:", err);
//     }
  
//     sendBtn.addEventListener("click", () => {
//       const message = userInput.value.trim();
//       if (message === "") return;
  
//       appendMessage("user", message);
//       userInput.value = "";
  
//       bot.reply("local-user", message).then((reply) => {
//         appendMessage("bot", reply);
//         speak(reply);
//       });
//     });
  
//     function appendMessage(sender, text) {
//       const messageDiv = document.createElement("div");
//       messageDiv.classList.add("message", sender);
//       messageDiv.textContent = text;
//       chatHistory.appendChild(messageDiv);
//       chatHistory.scrollTop = chatHistory.scrollHeight;
//     }
  
//     //  Speech synthesis (CalmAI speaks!)
//     function speak(text) {
//       if (window.speechSynthesis) {
//         const speech = new SpeechSynthesisUtterance(text);
//         speech.lang = "en-US";
//         window.speechSynthesis.speak(speech);
//       }
//     }
//   };
  