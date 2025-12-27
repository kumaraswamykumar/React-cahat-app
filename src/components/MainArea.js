import React, { useState } from "react";
import "./MainArea.css";

const user_list = ["Alan", "Bob", "Carol", "Dean", "Elin"];

function MainArea({ activeChannel }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    const randomUser = user_list[Math.floor(Math.random() * user_list.length)];
    const newMessage = {
      id: Date.now(),
      user: randomUser,
      text: input,
    };
    setMessages([newMessage, ...messages]);
    setInput("");
  };

  return (
    <div className="main-area">
      <h2>{activeChannel}</h2>
      <div className="chat-thread">
        {messages.map((msg) => (
          <div key={msg.id} className="message">
            <div className="avatar">{msg.user[0]}</div>
            <div className="content">
              <div className="username">{msg.user}</div>
              <div className="text">{msg.text}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="input-area">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default MainArea;
