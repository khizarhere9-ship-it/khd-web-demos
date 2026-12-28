import React from 'react';
import { Link } from 'react-router-dom';
import { isExternal } from './util';

interface SmartLinkProps {
  href: string;
  className?: string;
  children: React.ReactNode;
  onAnchor?: (id: string) => void;
  ariaLabel?: string;
}

/** Routes hrefs smartly: #anchors scroll smoothly, /paths use the router, everything else opens normally. */
export const SmartLink: React.FC<SmartLinkProps> = ({ href, className, children, onAnchor, ariaLabel }) => {
  if (href.startsWith('#')) {
    return (
      <a
        href={href}
        className={className}
        aria-label={ariaLabel}
        onClick={(e) => {
          e.preventDefault();
          onAnchor?.(href.slice(1));
        }}
      >
        {children}
      </a>
    );
  }
  if (href.startsWith('/')) {
    return (
      <Link to={href} className={className} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  const ext = isExternal(href);
  return (
    <a
      href={href}
      className={className}
      aria-label={ariaLabel}
      target={ext ? '_blank' : undefined}
      rel={ext ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>
  );
};
