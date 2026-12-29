import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './TextLink.module.css';

export type TextLinkVariant = 'default' | 'subtle';

interface BaseProps {
  variant?: TextLinkVariant;
  className?: string;
  children: ReactNode;
}

export type TextLinkProps =
  | (BaseProps & { to: string; href?: never } & Omit<
        AnchorHTMLAttributes<HTMLAnchorElement>,
        'href'
      >)
  | (BaseProps & { href: string; to?: never } & AnchorHTMLAttributes<HTMLAnchorElement>);

export function TextLink({
  variant = 'default',
  className,
  children,
  ...props
}: TextLinkProps) {
  const classes = [
    styles.link,
    variant === 'subtle' ? styles.subtle : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if ('to' in props && props.to !== undefined) {
    const { to, ...rest } = props;
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const { href, target, rel, ...rest } = props;
  const resolvedRel =
    target === '_blank' ? (rel ?? 'noopener noreferrer') : rel;

  return (
    <a href={href} target={target} rel={resolvedRel} className={classes} {...rest}>
      {children}
    </a>
  );
}
