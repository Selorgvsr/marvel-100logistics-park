import type { ComponentType } from 'react';
import {
  createBrowserRouter,
  Navigate,
  Outlet,
  RouterProvider,
  ScrollRestoration,
  useLocation,
  useRouteError,
  type RouteObject,
} from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { Loader } from '@/components/common/Loader';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/utils/constants';

/** Code-splits a page: the route loads its chunk before rendering. */
const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({
  Component: (await load()).default,
});

function RootLayout() {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  );
}

/** Redirects to the login page (remembering where the user was going) when signed out. */
function RequireAuth() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.login} replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}

function RouteError() {
  const error = useRouteError();
  console.error(error);
  return (
    <section className="status-page">
      <h1 className="status-page__title">Something went wrong</h1>
      <p className="status-page__text">Please reload the page. If the problem continues, contact us.</p>
      <Button variant="primary" className="status-page__action" onClick={() => window.location.reload()}>
        Reload page
      </Button>
    </section>
  );
}

const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    hydrateFallbackElement: <Loader fullPage />,
    errorElement: <RouteError />,
    children: [
      {
        // Site pages: header, page, "Contact Us" band, footer.
        element: <SiteLayout />,
        children: [
          { path: ROUTES.home, lazy: page(() => import('@/pages/home/Home')) },
          { path: ROUTES.about, lazy: page(() => import('@/pages/about/About')) },
          { path: ROUTES.land, lazy: page(() => import('@/pages/assets/Land')) },
          { path: ROUTES.build, lazy: page(() => import('@/pages/assets/Build')) },
          { path: ROUTES.rentLease, lazy: page(() => import('@/pages/assets/RentLease')) },
          { path: ROUTES.projects, lazy: page(() => import('@/pages/projects/Projects')) },
          { path: ROUTES.sustainability, lazy: page(() => import('@/pages/sustainability/Sustainability')) },
          { path: ROUTES.solar, lazy: page(() => import('@/pages/sustainability/Solar')) },
          { path: ROUTES.buy, lazy: page(() => import('@/pages/invest/Buy')) },
          { path: ROUTES.sell, lazy: page(() => import('@/pages/invest/Sell')) },
          { path: ROUTES.revenueModel, lazy: page(() => import('@/pages/invest/RevenueModel')) },
          { path: ROUTES.contact, lazy: page(() => import('@/pages/contact/Contact')) },
          { path: ROUTES.terms, lazy: page(() => import('@/pages/legal/Terms')) },
          { path: ROUTES.privacy, lazy: page(() => import('@/pages/legal/Privacy')) },
        ],
      },
      {
        // App screens: header and footer only.
        element: <SiteLayout withContact={false} />,
        children: [
          { path: ROUTES.login, lazy: page(() => import('@/pages/auth/Login')) },
          { path: ROUTES.register, lazy: page(() => import('@/pages/auth/Register')) },
          {
            element: <RequireAuth />,
            children: [{ path: ROUTES.dashboard, lazy: page(() => import('@/pages/dashboard/Dashboard')) }],
          },
          { path: '*', lazy: page(() => import('@/pages/NotFound')) },
        ],
      },
    ],
  },
];

const router = createBrowserRouter(routes);

export function AppRoutes() {
  return <RouterProvider router={router} />;
}
