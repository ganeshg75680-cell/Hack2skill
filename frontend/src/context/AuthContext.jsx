import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  clearStoredToken,
  fetchAuthProfile,
  getStoredToken,
  loginUser,
  registerUser,
  setStoredToken,
} from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getStoredToken());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(getStoredToken()));
  const [authError, setAuthError] = useState('');

  const refreshProfile = useCallback(async () => {
    const activeToken = getStoredToken();
    if (!activeToken) {
      setUser(null);
      return null;
    }

    const response = await fetchAuthProfile();
    setUser(response.user);
    return response.user;
  }, []);

  useEffect(() => {
    const existingToken = getStoredToken();
    if (!existingToken) {
      setLoading(false);
      return undefined;
    }

    let isMounted = true;

    const restoreSession = async () => {
      try {
        const response = await fetchAuthProfile();
        if (isMounted) {
          setUser(response.user);
          setToken(existingToken);
        }
      } catch (err) {
        if (isMounted) {
          if (err.status === 401 || err.status === 403) {
            clearStoredToken();
            setToken(null);
            setUser(null);
          } else {
            setAuthError(err.message || 'Unable to verify session.');
          }
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const signUp = useCallback(async ({ email, password, fullName, studentId, phone, department }) => {
    setAuthError('');
    try {
      const response = await registerUser({
        email,
        password,
        fullName,
        studentId: studentId || null,
        phone: phone || null,
        department: department || null,
      });
      setStoredToken(response.token);
      setToken(response.token);
      setUser(response.user);
      return response;
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  }, []);

  const signIn = useCallback(async ({ email, password }) => {
    setAuthError('');
    try {
      const response = await loginUser({ email, password });
      setStoredToken(response.token);
      setToken(response.token);
      setUser(response.user);
      return response;
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  }, []);

  const signOut = useCallback(() => {
    clearStoredToken();
    setToken(null);
    setUser(null);
    setAuthError('');
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      profile: user,
      loading,
      authError,
      isAuthenticated: Boolean(user && token),
      isAdmin: user?.role === 'admin',
      signUp,
      signIn,
      signOut,
      refreshProfile,
    }),
    [token, user, loading, authError, signUp, signIn, signOut, refreshProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
