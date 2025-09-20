import React from 'react';

export default function LanguageToggle({ language, setLanguage }) {
  return (
    <div className="flex gap-2 my-3">
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-2 rounded ${language === 'en' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}
      >
        English
      </button>
      <button
        onClick={() => setLanguage('hi')}
        className={`px-3 py-2 rounded ${language === 'hi' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}
      >
        हिन्दी
      </button>
    </div>
  );
}
