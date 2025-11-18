export default function Message({ sender, text }) {
  const isUser = sender === "user";

  return (
    <div className={`flex mb-3 ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[70%] px-4 py-2 rounded-xl text-sm shadow-sm
        ${
          isUser
            ? "bg-indigo-600 text-white rounded-br-sm"
            : "bg-white border border-indigo-100 text-gray-700 rounded-bl-sm"
        }`}
      >
        {text}
      </div>
    </div>
  );
}
