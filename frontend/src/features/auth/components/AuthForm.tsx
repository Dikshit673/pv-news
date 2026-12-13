import { type FormEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';

import { useToast } from '@/shared/hooks/useToast';

import { useAuth } from '../hooks/useAuth';
import { getAuthErrorMessage } from '../utils/authError';

type AuthFormProps = {
  mode: 'login' | 'register';
};

type AuthRedirectState = {
  from?: {
    pathname?: unknown;
    search?: unknown;
    hash?: unknown;
  };
};

const AuthForm = ({ mode }: AuthFormProps) => {
  const isRegistering = mode === 'register';
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn, signUp } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      if (isRegistering) {
        await signUp(email, password);
      } else {
        await signIn(email, password);
      }
      const redirectState = location.state as AuthRedirectState | null;
      const from = redirectState?.from;
      const pathname =
        typeof from?.pathname === 'string' &&
        from.pathname.startsWith('/') &&
        !from.pathname.startsWith('//')
          ? from.pathname
          : '/';
      const search = typeof from?.search === 'string' ? from.search : '';
      const hash = typeof from?.hash === 'string' ? from.hash : '';
      navigate(`${pathname}${search}${hash}`, { replace: true });
    } catch (requestError) {
      showToast(
        getAuthErrorMessage(
          requestError,
          `Could not ${isRegistering ? 'create your account' : 'sign in'}.`
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className='auth-page'>
      <div className='content-width auth-page__layout'>
        <div className='auth-page__intro'>
          <p className='eyebrow'>A better daily read</p>
          <h1>
            {isRegistering ? 'Make room for' : 'Welcome back to'}
            <br />
            <em>{isRegistering ? 'what matters.' : 'what matters.'}</em>
          </h1>
          <p>
            Save the stories you care about and pick up right where you left
            off.
          </p>
        </div>

        <form className='auth-form' onSubmit={handleSubmit}>
          <p className='eyebrow'>
            {isRegistering ? 'Create your account' : 'Member sign in'}
          </p>
          <h2 className='auth-form__title'>
            {isRegistering ? 'Join The Daily Brief' : 'Sign in'}
          </h2>

          <label className='auth-form__label' htmlFor='auth-email'>
            Email
          </label>
          <input
            className='auth-form__input'
            id='auth-email'
            type='email'
            autoComplete='email'
            maxLength={254}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label className='auth-form__label' htmlFor='auth-password'>
            Password
          </label>
          <input
            className='auth-form__input'
            id='auth-password'
            type='password'
            autoComplete={isRegistering ? 'new-password' : 'current-password'}
            minLength={8}
            maxLength={72}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button
            className='auth-form__submit'
            type='submit'
            disabled={isSubmitting}
          >
            {isSubmitting
              ? isRegistering
                ? 'Creating account...'
                : 'Signing in...'
              : isRegistering
                ? 'Create account'
                : 'Sign in'}
            {!isSubmitting && <span aria-hidden='true'>↗</span>}
          </button>

          <p className='auth-form__switch'>
            {isRegistering ? 'Already have an account?' : 'New here?'}{' '}
            <Link to={isRegistering ? '/login' : '/register'}>
              {isRegistering ? 'Sign in' : 'Create an account'}
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default AuthForm;
