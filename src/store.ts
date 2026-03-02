import { create } from 'zustand';

export type Role = 'admin' | 'user' | null;

export interface AuthState {
  isLoggedIn: boolean;
  isInitialized: boolean;
  documentContract: boolean;
  documentRole: Role;
  dashboardContract: boolean;
  dashboardRole: Role;
  settingsContract: boolean;
}

export const PRESET_USERS = {
  user1: {
    label: 'ユーザー1: 未初期設定',
    state: {
      isLoggedIn: true,
      isInitialized: false,
      documentContract: false,
      documentRole: null,
      dashboardContract: false,
      dashboardRole: null,
      settingsContract: false,
    } as AuthState
  },
  user2: {
    label: 'ユーザー2: アカウント権限のみ',
    state: {
      isLoggedIn: true,
      isInitialized: true,
      documentContract: false,
      documentRole: null,
      dashboardContract: false,
      dashboardRole: null,
      settingsContract: true,
    } as AuthState
  },
  user3: {
    label: 'ユーザー3: 全サービスフル権限',
    state: {
      isLoggedIn: true,
      isInitialized: true,
      documentContract: true,
      documentRole: 'admin',
      dashboardContract: true,
      dashboardRole: 'admin',
      settingsContract: true,
    } as AuthState
  }
};

export type UserType = keyof typeof PRESET_USERS;

interface StoreState extends AuthState {
  currentUser: UserType;
  setUser: (user: UserType) => void;
}

// --- Auth & Permission Store ---
export const useAuthStore = create<StoreState>((set) => ({
  currentUser: 'user2',
  ...PRESET_USERS.user2.state,
  
  // Actions
  setUser: (user: UserType) => set({ currentUser: user, ...PRESET_USERS[user].state }),
}));

// --- Device Store ---
export const useDeviceStore = create<any>((set) => ({
  isMobile: false,
  toggleMobile: () => set((s: any) => ({ isMobile: !s.isMobile })),
}));
