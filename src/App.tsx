import { RouterProvider, createBrowserRouter, Outlet, Navigate } from 'react-router-dom';
import { GlobalGuard, DocumentGuard, DashboardGuard, SettingsGuard } from './guards';
import * as Pages from './pages';
import { DebugPanel } from './DebugPanel';
import type { JSX } from 'react';

// === 実装を美しくする便利ルーティング関数 ===
const withDomain = (path: string, Guard: () => JSX.Element, children: any[]) => [
  { path, element: <Guard />, children },
  { path: `sp/${path}`, element: <Guard />, children }
];

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <div className="min-h-screen bg-white font-sans text-gray-900 border-t-8 border-blue-600 pr-72">
        <Outlet />
        <DebugPanel />
      </div>
    ),
    children: [
      { path: 'login', element: <Pages.Login /> },
      { path: 'uninitialized', element: <Pages.Uninitialized /> },
      { path: 'forbidden', element: <Pages.Unauthorized /> },
      
      {
        element: <GlobalGuard />,
        children: [
          { index: true, element: <Pages.Home /> },
          
          ...withDomain('document', DocumentGuard, [
            { index: true, element: <Pages.DocumentHome /> },
            { path: 'detail', element: <Pages.DocumentDetail /> },
          ]),
          
          ...withDomain('dashboard', DashboardGuard, [
            { index: true, element: <Pages.DashboardHome /> },
            { path: 'view/:id', element: <Pages.DashboardView /> },
          ]),

          ...withDomain('settings', SettingsGuard, [
            { index: true, element: <Pages.SettingsHome /> },
          ]),
        ]
      },
      { path: '*', element: <Navigate to="/" replace /> }
    ]
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}
