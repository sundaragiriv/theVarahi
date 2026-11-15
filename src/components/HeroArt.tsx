/**
 * HeroArt — a page hero's pattern, laid behind the right side of the section
 * and faded into the night behind the words. Each page gets its own variant,
 * so the pattern is part of how you recognise where you are.
 */
import React from 'react';
import PatternArt, { type PatternVariant } from './PatternArt';

const HeroArt: React.FC<{ variant: PatternVariant; seed: number }> = ({ variant, seed }) => (
  <div className="vn-hero-art" aria-hidden="true">
    <PatternArt variant={variant} seed={seed} cell={13} speed={0.8} />
  </div>
);

export default HeroArt;
