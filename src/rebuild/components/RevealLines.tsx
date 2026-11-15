/**
 * RevealLines — a heading that rises in line by line as it enters view.
 *
 * Lines are passed explicitly rather than measured: the break is an editorial
 * decision (the same rule the hero follows), and it means no layout read, no
 * resize listener and no shift. Each line sits in a clipping mask and slides up
 * out of it. Reduced motion renders the heading still.
 */
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { DUR, EASE } from '../../lib/motion';

type Props = {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
};

const RevealLines: React.FC<Props> = ({ lines, as = 'h2', className }) => {
  const reduce = useReducedMotion();
  const Tag = as;

  return (
    <Tag className={`vn-reveal${className ? ` ${className}` : ''}`}>
      {lines.map((line, i) => (
        <span className="vn-reveal__mask" key={line}>
          <motion.span
            className="vn-reveal__line"
            initial={reduce ? false : { y: '105%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true, margin: '0px 0px -12% 0px' }}
            transition={{ duration: DUR.slow, ease: EASE, delay: i * 0.08 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

export default RevealLines;
