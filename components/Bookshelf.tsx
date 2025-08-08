import React from 'react';
import type { Story } from '../types';
import { PromptInput } from './PromptInput';
import { SparkleIcon } from './icons';

interface BookshelfProps {
  stories: Story[];
  onGenerate: (prompt: string) => void;
  onRead: (story: Story) => void;
  isGenerating: boolean;
  language: string;
  onLanguageChange: (language: string) => void;
}

const StoryCover: React.FC<{ story: Story; onRead: (story: Story) => void }> = ({ story, onRead }) => (
  <button 
    onClick={() => onRead(story)} 
    className="group relative w-full aspect-[3/4] bg-orange-200 rounded-lg shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
    aria-label={`Read story: ${story.title}`}
  >
    {story.parts.length > 0 ? (
      <img src={story.parts[0].imageUrl} alt={story.title} className="w-full h-full object-cover" />
    ) : (
      <div className="w-full h-full bg-orange-100 flex items-center justify-center p-4">
         <SparkleIcon className="w-16 h-16 text-orange-400 opacity-50"/>
      </div>
    )}
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
    <h3 className="absolute bottom-0 left-0 p-4 font-display text-2xl text-white leading-tight">
      {story.title}
    </h3>
  </button>
);


export const Bookshelf: React.FC<BookshelfProps> = ({ stories, onGenerate, onRead, isGenerating, language, onLanguageChange }) => {
  return (
    <div className="space-y-12">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-6 md:p-10 border-2 border-orange-100">
        <PromptInput 
          onGenerate={onGenerate} 
          isLoading={isGenerating}
          language={language}
          onLanguageChange={onLanguageChange}
        />
      </div>
      
      {stories.length > 0 && (
        <div>
          <h2 className="text-4xl font-display text-center text-slate-700 mb-8">My Storybook Collection</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
            {stories.map(story => (
              <StoryCover key={story.id} story={story} onRead={onRead} />
            ))}
          </div>
        </div>
      )}

      {stories.length === 0 && !isGenerating && (
         <div className="text-center pt-16">
           <p className="text-slate-400 font-display text-2xl">Your bookshelf is empty!</p>
           <p className="text-slate-400 mt-2">Use the creator above to write your first story.</p>
         </div>
      )}
    </div>
  );
};
