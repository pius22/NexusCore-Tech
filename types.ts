import React, { ReactNode } from 'react';

export interface SectionProps {
  id?: string;
  className?: string;
}

export interface WrapperProps {
  children: ReactNode;
  id?: string;
  className?: string;
  classNameInner?: string;
}

export interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
}

export interface ServiceCardProps {
  title: string;
  description: string;
  index: number;
}

export interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialProps {
  name: string;
  role: string;
  company: string;
  content: string;
  image: string;
}