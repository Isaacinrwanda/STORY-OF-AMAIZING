import React, { useEffect, useRef, useState } from 'react';
import type { Story } from '../types';
import { LoadingSpinner } from './LoadingSpinner';
import { ArrowLeftIcon } from './icons';
import { MAX_STORY_PARTS } from '../constants';

interface StoryReaderProps {
  story: Story;
  isGenerating: boolean;
  onBack: () => void;
}

interface StoryPartCardProps {
    part: Story['parts'][0];
    index: number;
    containerRef: React.RefObject<HTMLDivElement>;
    triggerRef: React.RefObject<HTMLDivElement>;
}

const StoryPartCard: React.FC<StoryPartCardProps> = ({ part, index, containerRef, triggerRef }) => {
  const isEven = index % 2 === 0;
  const layoutClasses = isEven ? 'md:flex-row' : 'md:flex-row-reverse';

  return (
    <div ref={containerRef} className="py-12 scroll-mt-8">
      <h3 className="text-2xl font-display text-orange-400 mb-4">Page {index + 1}</h3>
      <div className={`flex flex-col ${layoutClasses} gap-6 items-center`}>
        <div className="md:w-1/2 w-full">
          <img 
            src={part.imageUrl} 
            alt={`Illustration for page ${index + 1} of the story.`}
            className="w-full h-auto object-cover rounded-2xl shadow-lg border-4 border-white"
          />
        </div>
        <div className="md:w-1/2 w-full">
          <p className="text-slate-600 text-lg leading-relaxed whitespace-pre-wrap">{part.text}</p>
        </div>
      </div>
      <div ref={triggerRef} style={{ height: '1px' }} />
    </div>
  );
};


export const StoryReader: React.FC<StoryReaderProps> = ({ story, isGenerating, onBack }) => {
  const isStoryFinished = !isGenerating && story.parts.length >= MAX_STORY_PARTS;
  const endOfStoryRef = useRef<HTMLDivElement>(null);
  const [lastAutoScrolledIndex, setLastAutoScrolledIndex] = useState(-1);
  
  const partContainerRefs = useRef<(React.RefObject<HTMLDivElement> | null)[]>([]);
  const partTriggerRefs = useRef<(React.RefObject<HTMLDivElement> | null)[]>([]);

  // Ensure refs are created for each part
  partContainerRefs.current = story.parts.map(
      (_, i) => partContainerRefs.current[i] ?? React.createRef()
  );
  partTriggerRefs.current = story.parts.map(
      (_, i) => partTriggerRefs.current[i] ?? React.createRef()
  );

  // Effect for auto-scrolling during story GENERATION
  useEffect(() => {
    if (isGenerating) {
      endOfStoryRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [story.parts.length, isGenerating]);

  // Effect for auto-scrolling when READING a finished story
  useEffect(() => {
    if (isGenerating || story.parts.length < 2) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const triggerIndex = partTriggerRefs.current.findIndex(
              (ref) => ref?.current === entry.target
            );
            
            if (triggerIndex !== -1 && triggerIndex > lastAutoScrolledIndex && triggerIndex < story.parts.length - 1) {
              setLastAutoScrolledIndex(triggerIndex);
              const nextPartRef = partContainerRefs.current[triggerIndex + 1];
              if (nextPartRef?.current) {
                setTimeout(() => {
                   nextPartRef.current?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                }, 250);
              }
            }
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -30% 0px', // Trigger when trigger element is 30% from the bottom of the viewport
        threshold: 0,
      }
    );

    const currentTriggers = partTriggerRefs.current;
    currentTriggers.forEach((ref) => {
      if (ref?.current) observer.observe(ref.current);
    });

    return () => {
      currentTriggers.forEach((ref) => {
        if (ref?.current) observer.unobserve(ref.current);
      });
    };
  }, [isGenerating, story.parts.length, lastAutoScrolledIndex]);


  return (
    <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-6 md:p-10 border-2 border-orange-100">
        <button 
          onClick={() => {
            setLastAutoScrolledIndex(-1); // Reset scroll tracking on back
            onBack();
          }}
          className="flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-700 transition-colors mb-6"
          aria-label="Back to My Storybooks"
        >
            <ArrowLeftIcon className="w-5 h-5" />
            Back to My Storybooks
        </button>

      <h2 className="text-4xl md:text-5xl font-display text-center text-slate-700 mb-8">{story.title}</h2>
      
      <div className="divide-y divide-orange-100">
        {story.parts.map((part, index) => (
          <StoryPartCard 
            key={index} 
            part={part} 
            index={index}
            containerRef={partContainerRefs.current[index]!}
            triggerRef={partTriggerRefs.current[index]!}
          />
        ))}
        
        {isGenerating && (
           <div className="flex flex-col items-center justify-center py-12 text-center">
            <LoadingSpinner />
            <p className="mt-4 text-slate-500 font-display text-xl">
              {story.parts.length === 0 ? 'Our storytellers are thinking...' : 'Writing the next page...'}
            </p>
          </div>
        )}
  
        {isStoryFinished && (
          <div className="text-center py-12">
            <h3 className="text-4xl font-display text-green-500">The End</h3>
            <p className="text-slate-500 mt-2 text-lg">We hope you enjoyed this adventure!</p>
          </div>
        )}

        <div ref={endOfStoryRef} />
      </div>
    </div>
  );
};