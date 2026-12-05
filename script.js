const proxyURL = "https://proxy-key-3t09.onrender.com/chat";

const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const statusText = document.getElementById("status");
const answer = document.getElementById("answer");

async function askTruck() {
  if (questionBox.value.trim() === "") {
    statusText.textContent = "Type a question first.";
    return;
  }

  answer.textContent = "";
  statusText.textContent = "Thinking...";

  askButton.disabled = true;

  try {
    const response = await fetch(proxyURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        system: "You are the chef of The Snack Feed. Answer in 2 sentences.",
        message: questionBox.value,
      }),
    });

    const data = await response.json();
    console.log(data);

    if (!response.ok) {
      statusText.textContent = data.error;
      return;
    }

    answer.textContent = data.reply;

    askButton.disabled = false;

    statusText.textContent = "";
    
  } catch (error) {
    statusText.textContent = "Can't reach the proxy. Try again in a minute.";
  } finally {
    askButton.disabled = false;
  }
}

askButton.addEventListener("click", askTruck);

questionBox.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    askTruck();
  }
});
