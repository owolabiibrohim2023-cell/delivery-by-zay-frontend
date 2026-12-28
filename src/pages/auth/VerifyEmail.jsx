import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import usePageTitle from '../../hooks/usePageTitle.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { Field, TextInput } from '../../components/Field.jsx';
import { resendVerification } from '../../services/authService.js';
import { isEmail } from '../../utils/format.js';

export default function VerifyEmail() {
  usePageTitle('Verify Email');
  const { verifyEmail } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState(searchParams.get('email') || '');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!cooldown) return undefined;
    const timer = window.setTimeout(() => {
      setCooldown((remaining) => Math.max(0, remaining - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const submit = async (event) => {
    event.preventDefault();
    if (!isEmail(email)) {
      setError('Enter a valid email address.');
      return;
    }
    if (!/^\d{6}$/.test(code)) {
      setError('Enter the 6-digit verification code from your email.');
      return;
    }

    setBusy(true);
    setError('');
    setMessage('');
    try {
      const user = await verifyEmail({ email: email.trim(), code });
      navigate(user.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
    } catch (err) {
      const detail = err.message || '';
      setError(
        err.status === 400 ||
          err.status === 422 ||
          /invalid|expired|verification code/i.test(detail)
          ? 'That verification code is invalid or has expired. Request a new code and try again.'
          : detail || 'Could not verify your email. Please try again.'
      );
    } finally {
      setBusy(false);
    }
  };

  const resend = async () => {
    if (!isEmail(email)) {
      setError('Enter a valid email address before requesting another code.');
      return;
    }

    setResending(true);
    setError('');
    setMessage('');
    try {
      const result = await resendVerification(email.trim());
      setMessage(result?.message || 'A new verification code has been sent to your email.');
      setCooldown(60);
    } catch (err) {
      setError(err.message || 'Could not resend the verification code.');
    } finally {
      setResending(false);
    }
  };

  return (
    <div>
      <span className="eyebrow">Email Verification</span>
      <h1 className="h-display mt-4 text-4xl md:text-5xl">Check your inbox.</h1>
      <p className="mt-3 text-[14px] text-ink/55">
        Enter the 6-digit code we sent to your email address to activate your account.
      </p>

      {error && (
        <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
          {error}
        </div>
      )}
      {message && (
        <div role="status" className="mt-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-[13px] text-green-700">
          {message}
        </div>
      )}

      <form className="mt-8 space-y-5" onSubmit={submit} noValidate>
        <Field label="Email" required>
          <TextInput
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@email.com"
            autoComplete="email"
            required
          />
        </Field>
        <Field label="Verification code" required hint="Enter the 6-digit code from your email.">
          <TextInput
            type="text"
            inputMode="numeric"
            pattern="[0-9]{6}"
            maxLength={6}
            value={code}
            onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="000000"
            autoComplete="one-time-code"
            required
          />
        </Field>
        <button type="submit" className="btn-primary w-full" disabled={busy}>
          {busy ? 'Verifying…' : 'Verify Email'}
        </button>
      </form>

      <button
        type="button"
        className="mt-5 w-full text-center text-[13px] font-semibold text-ink/60 underline decoration-brand underline-offset-4 hover:text-ink disabled:cursor-not-allowed disabled:opacity-50"
        onClick={resend}
        disabled={resending || cooldown > 0}
      >
        {resending ? 'Sending…' : cooldown > 0 ? `Resend Code in ${cooldown}s` : 'Resend Code'}
      </button>

      <p className="mt-8 text-center text-[13.5px] text-ink/55">
        Already verified?{' '}
        <Link to="/login" className="link-underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
