import type { PropsWithChildren, ReactElement } from 'react';

interface Props extends PropsWithChildren {
  className?: string;
}

export const SerifAccent = ({ children, className = '' }: Props): ReactElement => {
  return <span className={`font-serif italic tracking-[-0.02em] ${className}`}>{children}</span>;
};

export default SerifAccent;
