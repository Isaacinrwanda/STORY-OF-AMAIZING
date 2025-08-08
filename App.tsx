import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { Bookshelf } from './components/Bookshelf';
import { StoryReader } from './components/StoryDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { generateStoryPart, generateTitle } from './services/geminiService';
import type { Story } from './types';
import { MAX_STORY_PARTS, SUPPORTED_LANGUAGES } from './constants';

function App() {
  const [stories, setStories] = useState<Story[]>([]);
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [generatingStory, setGeneratingStory] = useState<Story | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [language, setLanguage] = useState<string>(SUPPORTED_LANGUAGES[0].value);
  const [error, setError] = useState<string | null>(null);
  
  const fetchNextStoryPart = useCallback(async () => {
    if (!generatingStory) return;
    
    const prompt = generatingStory.parts.length === 0 
      ? `Start a story about: ${generatingStory.title}` 
      : 'Continue the story.';
    
    const existingStory = generatingStory.parts.map(p => p.text).join('\n\n');

    try {
      const newPart = await generateStoryPart(prompt, existingStory, generatingStory.language);
      const updatedStory = { ...generatingStory, parts: [...generatingStory.parts, newPart] };
      setGeneratingStory(updatedStory);
      setActiveStory(updatedStory);
    } catch (err) {
      console.error(err);
      const message = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate part: ${message}`);
      if (generatingStory) {
        setStories(prev => [...prev, generatingStory]);
      }
      setGeneratingStory(null);
      setIsGenerating(false);
    }
  }, [generatingStory]);

  useEffect(() => {
    if (!generatingStory) return;

    const isFinished = generatingStory.parts.length >= MAX_STORY_PARTS;

    if (isFinished) {
      const finalStory = { ...generatingStory };
      setStories(prev => [...prev.filter(s => s.id !== finalStory.id), finalStory]);
      setGeneratingStory(null);
      setIsGenerating(false);
      return;
    }
    
    fetchNextStoryPart();
  }, [generatingStory, fetchNextStoryPart]);

  const handleGenerateStory = useCallback(async (prompt: string) => {
    if (isGenerating) return;
    if (!prompt) {
      setError('Please enter a story idea!');
      return;
    }
    setIsGenerating(true);
    setError(null);

    try {
      const title = await generateTitle(prompt, language);
      const newStory: Story = {
        id: Date.now().toString(),
        title,
        parts: [],
        language,
      };
      setGeneratingStory(newStory);
      setActiveStory(newStory);
    } catch (err) {
      console.error(err);
      const message = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to start story: ${message}`);
      setIsGenerating(false);
    }
  }, [isGenerating, language]);

  const handleReadStory = (story: Story) => {
    setActiveStory(story);
  };
  
  const handleBackToBookshelf = () => {
    setActiveStory(null);
  };

  return (
    <div className="min-h-screen bg-orange-50 text-slate-800">
      <Header />
      <main className="container mx-auto p-4 md:p-8">

        {error && (
          <div className="my-4 max-w-4xl mx-auto p-4 bg-red-100 text-red-700 border border-red-200 rounded-lg animate-fade-in">
            <button onClick={() => setError(null)} className="float-right font-bold">X</button>
            {error}
          </div>
        )}

        {activeStory ? (
          <StoryReader
            story={activeStory}
            isGenerating={isGenerating}
            onBack={handleBackToBookshelf}
          />
        ) : (
          <Bookshelf
            stories={stories}
            onGenerate={handleGenerateStory}
            onRead={handleReadStory}
            isGenerating={isGenerating}
            language={language}
            onLanguageChange={setLanguage}
          />
        )}
        
      </main>
      <footer className="text-center p-4 text-slate-500 text-sm">
        <p>Created with magic and AI by StorySpark.</p>
      </footer>
    </div>
  );
}

export default App;
