import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import type { NavItem } from '@/types';
import { cn } from '@/utils/helpers';

export interface SidebarProps {
  title?: string;
  items: NavItem[];
  /** Extra content pinned under the links (e.g. a sign-out button). */
  footer?: ReactNode;
}

/** Side navigation for signed-in screens (dashboard). */
export function Sidebar({ title, items, footer }: SidebarProps) {
  return (
    <aside className="sidebar">
      {title && <p className="sidebar__title">{title}</p>}
      <nav className="sidebar__nav" aria-label={title ?? 'Account'}>
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end
            className={({ isActive }) => cn('sidebar__link', isActive && 'is-active')}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      {footer && <div className="sidebar__footer">{footer}</div>}
    </aside>
  );
}
