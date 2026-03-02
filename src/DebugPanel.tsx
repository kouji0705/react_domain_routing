import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore, useDeviceStore, PRESET_USERS } from './store';
import type { UserType } from './store';

export const DebugPanel = () => {
  const { currentUser, setUser } = useAuthStore();
  const device = useDeviceStore();
  const nav = useNavigate();
  const location = useLocation();

  return (
    <div className="fixed top-0 right-0 bottom-0 w-72 p-6 bg-slate-900 border-l-4 border-indigo-500 text-white shadow-2xl z-50 flex flex-col gap-8 overflow-y-auto">
      
      {/* ユーザー切り替え・デバイス切り替え */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">👥 テストユーザー選択</span>
          <select 
            value={currentUser} 
            onChange={(e) => {
              setUser(e.target.value as UserType);
              // ユーザーを切り替えたらトップページに戻る（状態リセット感のため）
              if (location.pathname !== '/') nav('/');
            }} 
            className="bg-slate-800 border border-slate-600 text-white px-3 py-2 rounded-lg cursor-pointer hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
          >
            {Object.entries(PRESET_USERS).map(([key, user]) => (
              <option key={key} value={key}>{user.label}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">📱 デバイス</span>
          <button 
            onClick={device.toggleMobile} 
            className={`px-4 py-2 rounded-lg font-bold tracking-wider transition-colors border ${device.isMobile?'bg-purple-600 border-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.5)]':'bg-blue-600 hover:bg-blue-500 border-transparent'}`}
          >
            {device.isMobile ? 'Mobile' : 'PC'}
          </button>
        </div>
      </div>

    </div>
  );
};
