import { useState } from "react";

export default function ChatWindow() {
  const [messages, setMessages] = useState([
    { from: "Alice", text: "Hey there!" },
    { from: "Me", text: "Hi Alice 👋" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim() === "") return;
    setMessages([...messages, { from: "Me", text: input }]);
    setInput("");
  };

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-2">
        {messages.map((msg, i) => (
          <div key={i} className={`p-2 rounded-lg w-fit ${msg.from === "Me" ? "bg-indigo-100 ml-auto" : "bg-gray-100"}`}>
            <span className="text-sm text-gray-700 font-medium">{msg.from}: </span>{msg.text}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="mt-2 flex">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 border rounded-l-lg px-3 py-2 focus:outline-none"
        />
        <button
          onClick={sendMessage}
          className="bg-indigo-600 text-white px-4 py-2 rounded-r-lg hover:bg-indigo-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}
