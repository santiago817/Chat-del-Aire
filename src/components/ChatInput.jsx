import { useState } from "react";

export default function ChatInput({ onSend }) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  return (
    <div className="flex border-t border-indigo-200">
      <input
        className="flex-1 p-3 text-gray-700 outline-none"
        type="text"
        placeholder="Escribe un susurro del viento..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
      />

      <button
        onClick={handleSend}
        className="bg-indigo-600 text-white px-5 hover:bg-indigo-700 transition-all"
      >
        Enviar
      </button>
    </div>
  );
}
