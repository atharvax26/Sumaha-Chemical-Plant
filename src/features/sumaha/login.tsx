import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { ArrowRight, FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import plantImage from '@/assets/plant.jpg';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { useAuth } from './auth';

type Mode = 'sign-in' | 'sign-up';

export function Login() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [mode, setMode] = useState<Mode>('sign-in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState('');

  useEffect(() => {
    if (user) void navigate({ to: '/', replace: true });
  }, [navigate, user]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setConfirmation('');
    setPending(true);
    try {
      if (mode === 'sign-up') {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (signUpError) throw signUpError;
        if (!data.session) {
          setConfirmation('Check your email for a confirmation link before signing in.');
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) throw signInError;
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to complete sign-in. Please try again.');
    } finally {
      setPending(false);
    }
  }

  async function continueWith(provider: 'google' | 'lovable') {
    setError('');
    setConfirmation('');
    setPending(true);
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin });
      if (result.error) throw result.error;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to continue with that account. Please try again.');
      setPending(false);
    }
  }

  const signingUp = mode === 'sign-up';

  return (
    <main className="login-page">
      <section className="login-visual" aria-label="Sumaha plant operations">
        <img src={plantImage} alt="Illustrative chemical plant facility" />
        <div className="login-visual-copy">
          <h2>Operations, clearly in view.</h2>
          <p>Plant inventory and production workspace for Sumaha Speciality Chemicals.</p>
        </div>
      </section>
      <section className="login-form-wrap">
        <div className="login-form">
          <div className="brand">
            <div className="brand-mark"><FlaskConical size={23} strokeWidth={1.7} /></div>
            <div className="brand-copy">
              <div className="brand-name">SUMAHA<span className="text-primary">.</span></div>
              <div className="brand-subtitle">Plant Management</div>
            </div>
          </div>
          <h1>{signingUp ? 'Create your account' : 'Welcome back'}</h1>
          <p>{signingUp ? 'Register with your email to access your account.' : 'Sign in to your Sumaha account.'}</p>

          {error && <div className="login-error" role="alert">{error}</div>}
          {confirmation && <div className="form-note" role="status">{confirmation}</div>}

          <form onSubmit={submit}>
            <label className="form-field">
              <span>Email address</span>
              <input
                autoComplete="email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@company.com"
              />
            </label>
            <label className="form-field">
              <span>Password</span>
              <input
                autoComplete={signingUp ? 'new-password' : 'current-password'}
                type="password"
                minLength={6}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 6 characters"
              />
            </label>
            <Button type="submit" className="w-full" disabled={pending || authLoading}>
              {pending ? 'Please wait…' : signingUp ? 'Create account' : 'Sign in'}
              {!pending && <ArrowRight />}
            </Button>
          </form>

          <div className="login-separator"><span>or continue with</span></div>
          <div className="login-providers">
            <Button
              type="button"
              variant="outline"
              className="w-full justify-center border-[#747775] bg-[#FFFFFF] text-[#1F1F1F] hover:bg-[#F2F2F2]"
              disabled={pending || authLoading}
              onClick={() => void continueWith('google')}
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
                <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
              </svg>
              Continue with Google
            </Button>
            <Button type="button" variant="outline" className="w-full" disabled={pending || authLoading} onClick={() => void continueWith('lovable')}>
              Continue with Lovable
            </Button>
          </div>

          <p className="login-switch">
            {signingUp ? 'Already have an account?' : 'New to Sumaha?'}{' '}
            <Button type="button" variant="link" className="h-auto p-0" onClick={() => { setMode(signingUp ? 'sign-in' : 'sign-up'); setError(''); setConfirmation(''); }}>
              {signingUp ? 'Sign in' : 'Create an account'}
            </Button>
          </p>
          <Link to="/" className="login-demo-link">Continue to demo workspace</Link>
        </div>
      </section>
    </main>
  );
}