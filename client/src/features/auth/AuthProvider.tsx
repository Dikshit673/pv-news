import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { useToast } from '@/shared/hooks/useToast';

import { setAccessToken } from './api/apiClient';
import {
  getCurrentUser,
  login as loginRequest,
  logout as logoutRequest,
  refreshSession,
  register as registerRequest,
} from './api/authApi';
import { AuthContext } from './context/AuthContext';
import type { AuthSession, AuthUser } from './types';
import {
  getAuthErrorMessage,
  isUnauthorizedError,
} from './utils/authError';

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isReady, setIsReady] = useState(false);
  const { showToast } = useToast();

  const applySession = useCallback((session: AuthSession) => {
    setAccessToken(session.accessToken);
    setUser(session.user);
  }, []);

  useEffect(() => {
    let isMounted = true;
    const handleAuthExpired = () => {
      setAccessToken(null);
      setUser(null);
    };

    window.addEventListener('auth:expired', handleAuthExpired);

    const restoreSession = async () => {
      try {
        const { data: session } = await refreshSession();
        setAccessToken(session.data.accessToken);
        const { data } = await getCurrentUser();
        if (isMounted) setUser(data.data.user);
      } catch (error) {
        setAccessToken(null);
        if (isMounted && !isUnauthorizedError(error)) {
          showToast(
            getAuthErrorMessage(
              error,
              'Could not restore your sign-in session. Please try again later.'
            )
          );
        }
      } finally {
        if (isMounted) setIsReady(true);
      }
    };

    void restoreSession();
    return () => {
      isMounted = false;
      window.removeEventListener('auth:expired', handleAuthExpired);
    };
  }, [showToast]);

  const signIn = useCallback(
    async (email: string, password: string) => {
      const { data } = await loginRequest(email, password);
      applySession(data.data);
    },
    [applySession]
  );

  const signUp = useCallback(
    async (email: string, password: string) => {
      const { data } = await registerRequest(email, password);
      applySession(data.data);
    },
    [applySession]
  );

  const signOut = useCallback(async () => {
    await logoutRequest();
    setAccessToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isReady,
      signIn,
      signUp,
      signOut,
    }),
    [user, isReady, signIn, signUp, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
