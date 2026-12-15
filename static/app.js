
const messageInput = document.getElementById("message");
const chatBox = document.getElementById("chatBox");
const languageSelect = document.getElementById("language");

function addMessage(sender, message, className) {
    const div = document.createElement("div");
    div.className = className;

    const label = document.createElement("strong");
    label.textContent = sender + ": ";

    const content = document.createElement("span");
    content.textContent = message;

    div.appendChild(label);
    div.appendChild(content);
    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
    const message = messageInput.value.trim();

    if (!message) return;

    addMessage("YOU", message, "user-message");
    messageInput.value = "";

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: message })
        });

        if (!response.ok) {
            throw new Error("Server error");
        }

        const data = await response.json();

        addMessage("JARVIS", data.reply, "bot-message");
        speak(data.reply);

    } catch (error) {
        addMessage(
            "JARVIS",
            "Connection problem. Please try again.",
            "bot-message"
        );
    }
}

function speak(message) {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = languageSelect.value;
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}

function startListening() {
    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Please use Google Chrome for voice input.");
        return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = languageSelect.value;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = function(event) {
        messageInput.value =
            event.results[0][0].transcript;

        sendMessage();
    };

    recognition.onerror = function() {
        alert("Microphone error. Check microphone permission.");
    };

    recognition.start();
}

messageInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});
