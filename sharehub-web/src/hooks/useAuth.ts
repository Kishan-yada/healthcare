import { useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useAuthStore } from '@/stores/authStore';

export const useAuth = () => {
  const { user, session, setUser, setSession, setLoading, logout } = useAuthStore();

  useEffect(() => {
    const getInitialSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    };

    getInitialSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [setSession, setUser, setLoading]);

  const signOut = async () => {
    await supabase.auth.signOut();
    logout();
  };

  return {
    user,
    session,
    isLoading: useAuthStore((state) => state.isLoading),
    signOut,
  };
};
