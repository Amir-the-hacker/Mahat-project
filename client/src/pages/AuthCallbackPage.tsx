import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

/**
 * Landing page for the Google OAuth callback.
 * Extracts ?token= from the URL, stores it, fetches the user profile,
 * then navigates to the main app.
 */
const AuthCallbackPage: React.FC = () => {
  const { setTokenAndFetchUser } = useAuth();
  const navigate = useNavigate();
  const handled = useRef(false);

  useEffect(() => {
    if (handled.current) return;
    handled.current = true;

    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');

    if (!token) {
      navigate('/login', { replace: true });
      return;
    }

    setTokenAndFetchUser(token)
      .then(() => navigate('/', { replace: true }))
      .catch(() => navigate('/login', { replace: true }));
  }, [navigate, setTokenAndFetchUser]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0d0d0f]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-2 border-transparent border-t-violet-500 animate-spin" />
        <p className="text-white/50 text-sm tracking-wide">Signing you in…</p>
      </div>
    </div>
  );
};

export default AuthCallbackPage;
