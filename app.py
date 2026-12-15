
from flask import Flask, render_template, request, jsonify
from datetime import datetime

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json()
    message = data.get("message", "").lower()

    if "hello" in message or "hi" in message:
        reply = "Hello! I am JARVIS. How can I help you?"
    elif "your name" in message or "nee peru" in message:
        reply = "I am JARVIS, your personal AI assistant."
    elif "time" in message:
        reply = "The current time is " + datetime.now().strftime("%I:%M %p")
    elif "date" in message:
        reply = "Today's date is " + datetime.now().strftime("%d-%m-%Y")
    elif "హలో" in message:
        reply = "నమస్కారం! నేను JARVIS. మీకు ఎలా సహాయం చేయాలి?"
    else:
        reply = "I am listening. Tell me more!"

    return jsonify({"reply": reply})

if __name__ == "__main__":
    app.run(debug=True)
