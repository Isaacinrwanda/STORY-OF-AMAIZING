import React from 'react';
import { SparkleIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-orange-400 text-white p-4 shadow-md">
      <div className="container mx-auto flex items-center justify-center gap-4">
        <SparkleIcon className="w-10 h-10 text-yellow-300" />
        <h1 className="text-4xl md:text-5xl font-display tracking-wide">
          StorySpark AI
        </h1>
        <SparkleIcon className="w-10 h-10 text-yellow-300" />
      </div>
    </header>
  );
};
