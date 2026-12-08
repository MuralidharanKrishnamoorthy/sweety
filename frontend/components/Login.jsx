import { useState } from 'react';
import PasswordInput from './PasswordInput.jsx';
import LoadingStatus from './LoadingStatus.jsx';
import { validateAuthForm } from './auth-validation.js';
import { authApi } from '../service/api.service.js';

const Login = ({ onLogin }) => {
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fieldErrors = validateAuthForm(form);
    setErrors(fieldErrors);

    if (Object.keys(fieldErrors).length > 0) return;

    const { email, password } = form.elements;
    setSubmitting(true);
    try {
      await authApi.login({ email: email.value, password: password.value });
      onLogin();
    } catch (error) {
      setErrors({ form: error.code === 'ECONNABORTED'
        ? 'Login took too long. Please try again.'
        : error.response?.data?.message || 'Could not log in. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <h1 id="auth-heading">Log in</h1>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="login-email">Email</label>
        <input
          id="login-email" name="email" type="email" autoComplete="email" required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'login-email-error' : undefined}
        />
        {errors.email && <p id="login-email-error" className="field-error" role="alert">{errors.email}</p>}

        <label htmlFor="login-password">Password</label>
        <PasswordInput
          id="login-password" name="password" autoComplete="current-password" required
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? 'login-password-error' : undefined}
        />
        {errors.password && <p id="login-password-error" className="field-error" role="alert">{errors.password}</p>}

        {errors.form && <p className="dashboard-error" role="alert">{errors.form}</p>}
        {submitting && <LoadingStatus>Logging in…</LoadingStatus>}
        <button type="submit" disabled={submitting}>Log in</button>
      </form>
    </>
  );
};

export default Login;
