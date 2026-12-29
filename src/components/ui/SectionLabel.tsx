import type { HTMLAttributes, ReactNode } from 'react';
import styles from './SectionLabel.module.css';

export interface SectionLabelProps extends HTMLAttributes<HTMLSpanElement> {
  index?: string;
  inverse?: boolean;
  children: ReactNode;
}

export function SectionLabel({
  index,
  inverse = false,
  className,
  children,
  ...props
}: SectionLabelProps) {
  const classes = [styles.label, inverse ? styles.inverse : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} {...props}>
      {index ? <span className={styles.index}>{index}</span> : null}
      <span>{children}</span>
    </span>
  );
}
