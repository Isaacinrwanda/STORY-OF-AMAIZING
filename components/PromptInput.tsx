import React, { useState } from 'react';
import { FUNNY_TOPICS, SUPPORTED_LANGUAGES } from '../constants';

interface PromptInputProps {
  onGenerate: (prompt: string) => void;
  isLoading: boolean;
  language: string;
  onLanguageChange: (language: string) => void;
}

export const PromptInput: React.FC<PromptInputProps> = ({ onGenerate, isLoading, language, onLanguageChange }) => {
  const [prompt, setPrompt] = useState<string>('');

  const handleGenerateClick = () => {
    onGenerate(prompt);
  };

  const handleTopicClick = (topic: string) => {
    setPrompt(topic);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-display text-center text-orange-500 mb-2">What's your story about?</h2>
        <p className="text-center text-slate-500">
          Enter your own funny idea or choose one below to get started!
        </p>
      </div>

      <div className="space-y-4">
        <div>
           <label htmlFor="language-select" className="block text-sm font-medium text-slate-600 mb-1 text-center">
            Choose a language
          </label>
          <select 
            id="language-select"
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
            disabled={isLoading}
            className="w-full max-w-xs mx-auto block p-2 border-2 border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-shadow duration-200"
          >
            {SUPPORTED_LANGUAGES.map(lang => (
              <option key={lang.value} value={lang.value}>{lang.label}</option>
            ))}
          </select>
        </div>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., A hippo who wants to be a ballerina"
          className="w-full p-4 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-shadow duration-200"
          rows={3}
          disabled={isLoading}
          aria-label="Story idea prompt"
        />
      </div>

      <div className="flex flex-wrap gap-2 justify-center">
        {FUNNY_TOPICS.map((topic) => (
          <button
            key={topic}
            onClick={() => handleTopicClick(topic)}
            disabled={isLoading}
            className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm hover:bg-yellow-200 transition-colors disabled:opacity-50"
          >
            {topic}
          </button>
        ))}
      </div>
      <div className="text-center">
        <button
          onClick={handleGenerateClick}
          disabled={isLoading || !prompt}
          className="w-full md:w-auto font-display text-xl px-12 py-4 bg-orange-500 text-white rounded-full shadow-lg hover:bg-orange-600 transition-transform duration-200 ease-in-out transform hover:scale-105 disabled:bg-slate-300 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isLoading ? 'Creating Magic...' : 'Generate Story'}
        </button>
      </div>
    </div>
  );
};
