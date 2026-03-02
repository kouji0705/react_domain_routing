import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore, useDeviceStore } from './store';

// 1. グローバルガード（全サービス共通）
export const GlobalGuard = () => {
  const { isLoggedIn, isInitialized } = useAuthStore();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  if (!isInitialized) return <Navigate to="/uninitialized" replace />;
  return <Outlet />;
};

// 2. ドキュメントガード
export const DocumentGuard = () => {
  const { documentContract, documentRole } = useAuthStore();
  const { isMobile } = useDeviceStore();
  const { pathname } = useLocation();

  if (!documentContract || !documentRole) return <Navigate to="/forbidden" replace />;
  
  if (isMobile && !pathname.startsWith('/sp/')) {
    return <Navigate to={`/sp${pathname}`} replace />;
  }
  if (!isMobile && pathname.startsWith('/sp/')) {
    return <Navigate to={pathname.replace(/^\/sp/, '') || '/'} replace />;
  }
  return <Outlet />;
};

// 3. ダッシュボードガード
export const DashboardGuard = () => {
  const { dashboardContract, dashboardRole } = useAuthStore();
  const { isMobile } = useDeviceStore();
  const { pathname } = useLocation();

  if (!dashboardContract) return <Navigate to="/forbidden" replace />;

  const isViewPage = pathname.includes('/view');
  
  if (!isViewPage) {
    if (dashboardRole !== 'admin') return <Navigate to="/forbidden" replace />;
    if (isMobile) return <Navigate to="/forbidden" replace />; // 管理画面はPC専用
  }
  
  // スマホはSP版へ、PCはPC版へ（管理者画面でPCから `/sp/dashboard` にアクセスされた場合も `/dashboard` に戻す）
  if (isMobile && !pathname.startsWith('/sp/')) {
    return <Navigate to={`/sp${pathname}`} replace />;
  }
  if (!isMobile && pathname.startsWith('/sp/')) {
    return <Navigate to={pathname.replace(/^\/sp/, '') || '/'} replace />;
  }

  return <Outlet />;
};

// 4. 設定ガード (元 AccountGuard)
export const SettingsGuard = () => {
  const { settingsContract } = useAuthStore();
  const { isMobile } = useDeviceStore();
  const { pathname } = useLocation();

  if (!settingsContract) return <Navigate to="/forbidden" replace />;
  
  if (isMobile && !pathname.startsWith('/sp/')) {
    return <Navigate to={`/sp${pathname}`} replace />;
  }
  if (!isMobile && pathname.startsWith('/sp/')) {
    return <Navigate to={pathname.replace(/^\/sp/, '') || '/'} replace />;
  }
  return <Outlet />;
};
