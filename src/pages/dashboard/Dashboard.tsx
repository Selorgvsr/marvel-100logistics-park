import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { Loader } from '@/components/common/Loader';
import { Modal } from '@/components/common/Modal';
import { Sidebar } from '@/components/layout/Sidebar';
import { useAuth } from '@/hooks/useAuth';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { userService } from '@/services/userService';
import type { NavItem, User } from '@/types';
import { ROUTES } from '@/utils/constants';
import { getInitials } from '@/utils/helpers';

const SIDEBAR_LINKS: NavItem[] = [
  { label: 'Overview', to: ROUTES.dashboard },
  { label: 'Projects', to: ROUTES.projects },
  { label: 'Buy', to: ROUTES.buy },
  { label: 'Sell', to: ROUTES.sell },
  { label: 'Rent & Lease asset', to: ROUTES.rentLease },
];

const SHORTCUTS = [
  { title: 'Buy an asset', text: 'Ready, nearing-completion and pre-launch warehousing.', to: ROUTES.buy },
  { title: 'Sell your asset', text: 'Share site details for a transparent evaluation.', to: ROUTES.sell },
  { title: 'Lease a warehouse', text: 'Flexible, A-grade space in prime locations.', to: ROUTES.rentLease },
  { title: 'Our projects', text: 'Six A-grade parks around Chennai.', to: ROUTES.projects },
];

export default function Dashboard() {
  useDocumentTitle('Dashboard');
  const { user, logout, setUser } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<User | null>(user);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    let active = true;
    userService
      .getProfile()
      .then((fresh) => {
        if (!active) return;
        setProfile(fresh);
        setUser(fresh);
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : 'Could not load your profile.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [setUser]);

  const handleLogout = async () => {
    setConfirmOpen(false);
    await logout();
    navigate(ROUTES.home, { replace: true });
  };

  return (
    <section className="dashboard">
      <div className="dashboard__inner">
        <Sidebar
          title="My account"
          items={SIDEBAR_LINKS}
          footer={
            <Button variant="light" block onClick={() => setConfirmOpen(true)}>
              Sign out
            </Button>
          }
        />

        <div className="dashboard__content">
          <h1 className="dashboard__title">Welcome{profile ? `, ${profile.name}` : ''}</h1>

          <div className="dashboard__profile">
            {loading && !profile ? (
              <Loader label="Loading your profile…" />
            ) : profile ? (
              <>
                <span className="dashboard__avatar" aria-hidden="true">
                  {getInitials(profile.name)}
                </span>
                <div>
                  <p className="dashboard__name">{profile.name}</p>
                  <p className="dashboard__email">{profile.email}</p>
                </div>
              </>
            ) : null}
            {error && (
              <p className="dashboard__error" role="alert">
                {error}
              </p>
            )}
          </div>

          <h2 className="dashboard__subtitle">Explore</h2>
          <div className="dashboard__grid">
            {SHORTCUTS.map((shortcut) => (
              <div className="dashboard__card" key={shortcut.to}>
                <h3 className="dashboard__card-title">{shortcut.title}</h3>
                <p className="dashboard__card-text">{shortcut.text}</p>
                <Button to={shortcut.to} variant="primary" className="dashboard__card-action">
                  Open
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Modal
        open={confirmOpen}
        title="Sign out?"
        onClose={() => setConfirmOpen(false)}
        footer={
          <>
            <Button variant="light" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleLogout}>
              Sign out
            </Button>
          </>
        }
      >
        You will need to sign in again to see your dashboard.
      </Modal>
    </section>
  );
}
