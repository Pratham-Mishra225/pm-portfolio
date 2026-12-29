import type { HTMLAttributes } from 'react';
import styles from './Divider.module.css';

export type DividerOrientation = 'horizontal' | 'vertical';
export type DividerTone = 'subtle' | 'strong' | 'inverse';

export interface DividerProps extends HTMLAttributes<HTMLElement> {
  orientation?: DividerOrientation;
  tone?: DividerTone;
}

export function Divider({
  orientation = 'horizontal',
  tone = 'subtle',
  className,
  ...props
}: DividerProps) {
  const classes = [
    styles.divider,
    styles[orientation],
    tone !== 'subtle' ? styles[tone] : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (orientation === 'vertical') {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className={classes}
        {...props}
      />
    );
  }

  return <hr className={classes} {...props} />;
}
