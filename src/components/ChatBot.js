import React, { useState } from "react";

function ChatBot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    setMessages([...messages, { text: input, sender: "user" }]);
    setInput("");
  };

  return (
    <div className="card">
      <h2>Mock Interview</h2>

      <div style={{ border: "1px solid black", height: "200px", overflowY: "scroll" }}>
        {messages.map((msg, index) => (
          <p key={index}><b>{msg.sender}:</b> {msg.text}</p>
        ))}
      </div>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default ChatBot;
