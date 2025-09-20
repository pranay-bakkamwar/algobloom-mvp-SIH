import React from 'react';

export default function ChatBubble({ from, message }) {
  const isUser = from === 'user' || from === 'farmer';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[80%] p-3 rounded-xl my-2 break-words
        ${isUser ? 'bg-green-600 text-white' : 'bg-green-100 text-green-900'}`}>
        <div className="text-sm whitespace-pre-wrap">{message}</div>
      </div>
    </div>
  );
}
