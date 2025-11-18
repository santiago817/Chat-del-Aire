import { useEffect, useState, useRef } from "react";
import Message from "../components/Message";
import ChatInput from "../components/ChatInput";

export default function Chat() {
  const [messages, setMessages] = useState([
    { id: 1, sender: "bot", text: "Bienvenido al Chat del Aire" },
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const autoMessages = [
      "El viento trae nuevos susurros…",
      "En el aire hay mensajes ocultos.",
      "¿Escuchas la brisa?",
      "El sol acaricia suavemente las hojas.",
      "Cada ráfaga cuenta historias antiguas.",
      "Cierra los ojos y siente la corriente del aire.",
      "Los secretos del cielo flotan a tu alrededor.",
      "Respira profundo, el aire te habla.",
    ];

    let index = 0;

    const interval = setInterval(() => {
      if (index < autoMessages.length) {
        setMessages((prev) => [
          ...prev,
          { id: Date.now(), sender: "bot", text: autoMessages[index] },
        ]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const sendUserMessage = (text) => {
    if (!text || !text.trim()) return;
    setMessages((prev) => [...prev, { id: Date.now(), sender: "user", text }]);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col w-full max-w-md h-[600px] bg-white rounded-2xl shadow-xl mx-auto mt-10 overflow-hidden border border-indigo-100">
      <div className="flex-1 p-4 overflow-y-auto bg-indigo-50 flex flex-col gap-2">
        {messages
          .filter((m) => m.text && m.text.trim() !== "")
          .map((m, i, arr) => (
            <Message
              key={m.id}
              sender={m.sender}
              text={m.text}
              ref={i === arr.length - 1 ? chatEndRef : null}
            />
          ))}
      </div>
      <ChatInput onSend={sendUserMessage} />
    </div>
  );
}
