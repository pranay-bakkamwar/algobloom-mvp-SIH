export default function MessageBubble({ sender, text }) {
  const isBot = sender === "bot";

  return (
    <div className={`flex ${isBot ? "justify-start" : "justify-end"} mb-2`}>
      <div
        className={`rounded-2xl px-4 py-2 max-w-xs ${
          isBot
            ? "bg-green-200 text-black rounded-bl-none"
            : "bg-green-600 text-white rounded-br-none"
        }`}
      >
        {text}
      </div>
    </div>
  );
}
