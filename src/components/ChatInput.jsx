import React, { useState, useRef } from 'react';

export default function ChatInput({ onSend, placeholder }) {
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  const handleSend = () => {
    const t = input.trim();
    if (!t) return;
    onSend(t);
    setInput('');
  };

  const toggleListen = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Voice not supported in this browser.');
      return;
    }
    if (!recognitionRef.current) {
      const r = new SpeechRecognition();
      r.lang = 'en-IN';
      r.interimResults = false;
      r.onresult = (ev) => {
        const t = ev.results[0][0].transcript;
        setInput(prev => (prev ? prev + ' ' + t : t));
      };
      r.onend = () => setListening(false);
      recognitionRef.current = r;
    }
    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
    } else {
      recognitionRef.current.start();
      setListening(true);
    }
  };

  return (
    <div className="flex gap-2 mt-3 w-full max-w-md">
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter') handleSend(); }}
        placeholder={placeholder || "Type your message..."}
        className="flex-1 border border-green-300 rounded-l-xl p-2 text-lg focus:outline-none"
      />
      <button
        onClick={toggleListen}
        className={`px-3 rounded-r-none border border-green-300 ${listening ? 'bg-red-100' : 'bg-white'}`}
        title="Voice input"
      >
        🎙
      </button>
      <button
        onClick={handleSend}
        className="bg-green-600 text-white px-4 rounded-r-xl"
      >
        Send
      </button>
    </div>
  );
}
