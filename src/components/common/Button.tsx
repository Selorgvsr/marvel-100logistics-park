import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/helpers';

/**
 * Variants from the design:
 *  - primary: dark pill CTA ("Buy Now", "Schedule Site Visit"…)
 *  - accent:  purple header "Contact" button
 *  - outline: white-outlined "View More" on dark tiles
 *  - light:   lavender secondary action (app screens)
 */
export type ButtonVariant = 'primary' | 'accent' | 'outline' | 'light';

interface CommonProps {
  variant?: ButtonVariant;
  /** Stretch to the container width. */
  block?: boolean;
  /** Rendered after the label (e.g. an arrow). */
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & { to?: undefined; href?: undefined };
type RouterLinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps | 'href'> & { to: string; href?: undefined };
type AnchorProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & { href: string; to?: undefined };

export type ButtonProps = NativeButtonProps | RouterLinkProps | AnchorProps;

export function Button(props: ButtonProps) {
  const { variant = 'primary', block = false, icon, className, children, ...rest } = props;
  const classes = cn('btn', `btn--${variant}`, block && 'btn--block', className);
  const content = (
    <>
      {children}
      {icon}
    </>
  );

  if (rest.to !== undefined) {
    const { to, ...linkProps } = rest as Omit<RouterLinkProps, keyof CommonProps>;
    return (
      <Link to={to} className={classes} {...linkProps}>
        {content}
      </Link>
    );
  }

  if (rest.href !== undefined) {
    const anchorProps = rest as Omit<AnchorProps, keyof CommonProps>;
    return (
      <a className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const { type = 'button', ...buttonProps } = rest as Omit<NativeButtonProps, keyof CommonProps>;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
