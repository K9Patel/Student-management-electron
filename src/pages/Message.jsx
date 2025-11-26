import React, { useState, useEffect } from "react";

export default function MessageBoard() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  // Receive updated message list from Electron
  useEffect(() => {
    window.electronAPI.onMessageList((data) => {
      setMessages(data);
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;

    window.electronAPI.sendMessage(input); // send to main
    setInput(""); // reset text box
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>📝 Message Board</h2>
      
      <form onSubmit={handleSubmit}>
        <input
          style={{ padding: "8px", width: "250px", marginRight: "10px" }}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button style={{ padding: "8px 15px" }} type="submit">Add</button>
      </form>

      <ol style={{ marginTop: "20px", listStyleType: "none" }}>
        {messages.map((msg, index) => (
          <li key={index} style={{ margin: "8px 0", fontSize: "18px" }}>
             {msg}
          </li>
        ))}
      </ol>
    </div>
  );
}
