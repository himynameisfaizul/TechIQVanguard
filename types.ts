// Import React to resolve the 'React' namespace errors
import React from 'react';

export interface ServiceCardProps {
  title: string;
  description: string;
  // Fix: Using React.ReactNode requires importing React
  icon: React.ReactNode;
  index: number;
}

export interface IndustryProps {
  name: string;
  // Fix: Using React.ReactNode requires importing React
  icon: React.ReactNode;
}

export interface StatProps {
  value: string;
  label: string;
}