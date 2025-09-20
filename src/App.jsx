import React from "react";
import Chatbot from "./components/Chatbot";

function App() {
  return (
    <div className="min-h-screen bg-green-50 flex flex-col items-center p-6">
      {/* Header */}
      <h1 className="text-4xl font-bold text-green-700 mb-6">
        🌱 Farmer AI Assistant
      </h1>

      {/* Chatbot Component */}
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-4">
        <Chatbot />
      </div>
    </div>
  );
}

export default App;
