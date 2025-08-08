import React from 'react';

interface IconProps {
  className?: string;
}

export const SparkleIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 01.75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 019.75 22.5a.75.75 0 01-.75-.75v-7.19c0-1.767.99-3.37 2.55-4.126zM15.085 18.34a6.75 6.75 0 01-5.335-5.335 4.142 4.142 0 012.55-4.126C15.99 7.13 18.37 4.5 21 2.25c-2.25 2.75-4.87 5.13-6.66 6.84A6.75 6.75 0 0115.085 18.34z"
      clipRule="evenodd"
    />
    <path d="M5.25 3a.75.75 0 00-.75.75v2.25a.75.75 0 001.5 0V4.5a.75.75 0 00-.75-.75zM8.25 3a.75.75 0 00-.75.75v1.5a.75.75 0 001.5 0v-1.5A.75.75 0 008.25 3zM9.75 6a.75.75 0 00-.75.75v1.5a.75.75 0 001.5 0v-1.5A.75.75 0 009.75 6z" />
  </svg>
);

export const ArrowLeftIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10 19l-7-7m0 0l7-7m-7 7h18"
    />
  </svg>
);