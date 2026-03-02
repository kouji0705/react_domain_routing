import { useLocation, Link } from 'react-router-dom';

export const PageTemplate = ({ title }: { title: string }) => {
  const { pathname } = useLocation();
  return (
    <div className="p-10 flex flex-col items-center pt-20 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-gray-800">{title}</h1>
      <p className="text-xl px-4 py-2 bg-blue-50 text-blue-800 border-2 border-blue-200 rounded-lg shadow-sm font-mono tracking-wider mb-12">
        URL: {pathname}
      </p>

      {/* プロダクトコード側のナビゲーション */}
      <div className="w-full bg-white border border-gray-200 rounded-xl shadow-sm p-6 mt-8">
        <h2 className="text-lg font-bold text-gray-700 mb-4 border-b pb-2">📂 アプリ内ナビゲーション（リンク）</h2>
        <div className="flex flex-wrap gap-3 text-sm">
          <Link to="/" className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded transition-colors font-medium">🏠 Top</Link>
          <Link to="/document" className="bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-200 px-4 py-2 rounded transition-colors font-medium">📄 ドキュメントPC</Link>
          <Link to="/document/detail" className="bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-200 px-4 py-2 rounded transition-colors font-medium">✅ ドキュメント詳細</Link>
          <Link to="/dashboard" className="bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 px-4 py-2 rounded transition-colors font-medium">📊 ダッシュボード管理</Link>
          <Link to="/dashboard/view/1" className="bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 px-4 py-2 rounded transition-colors font-medium">📝 ダッシュボード閲覧</Link>
          <Link to="/settings" className="bg-pink-50 hover:bg-pink-100 text-pink-800 border border-pink-200 px-4 py-2 rounded transition-colors font-medium">📦 設定PC</Link>
        </div>
      </div>
    </div>
  );
};

export const Login = () => <PageTemplate title="👤 ログイン画面 (/login)" />;
export const Home = () => <PageTemplate title="🏠 トップ画面 (GlobalGuard通過済)" />;
export const Unauthorized = () => <PageTemplate title="🚫 アクセス拒否 (権限エラー)" />;
export const Uninitialized = () => (
  <div className="p-10 flex flex-col items-center justify-center pt-20">
    <h1 className="text-3xl font-bold text-red-600 mb-4">⚠️ 初期設定が未完了です</h1>
    <p className="text-gray-700 bg-red-50 p-4 rounded-lg">この画面は「未設定」の場合に強制転送されるウィザード画面等のイメージです。</p>
  </div>
);

// Domains
export const DocumentHome = () => <PageTemplate title="📄 ドキュメントトップ画面" />;
export const DocumentDetail = () => <PageTemplate title="✅ ドキュメント詳細画面 (ロール必要)" />;
export const DashboardHome = () => <PageTemplate title="📊 ダッシュボード管理画面 (管理者のみ)" />;
export const DashboardView = () => <PageTemplate title="📝 ダッシュボード閲覧画面 (誰でもOK)" />;
export const SettingsHome = () => <PageTemplate title="📦 設定トップ画面" />;
