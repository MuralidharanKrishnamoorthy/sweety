import { useState } from 'react';
import PasswordInput from './PasswordInput.jsx';
import LoadingStatus from './LoadingStatus.jsx';
import { validateAuthForm } from './auth-validation.js';
import { authApi } from '../service/api.service.js';

const Register = ({ onRegister }) => {
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fieldErrors = validateAuthForm(form);
    setErrors(fieldErrors);

    if (Object.keys(fieldErrors).length > 0) return;

    const { name, email, password } = form.elements;
    setSubmitting(true);
    try {
      await authApi.register({ name: name.value, email: email.value, password: password.value });
      onRegister();
    } catch (error) {
      setErrors({ form: error.code === 'ECONNABORTED'
        ? 'Registration took too long. Check if you can log in before trying again.'
        : error.response?.data?.message || 'Could not create the account. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <h1 id="auth-heading">Create an account</h1>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="register-name">Name</label>
        <input
          id="register-name" name="name" type="text" autoComplete="name" required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'register-name-error' : undefined}
        />
        {errors.name && <p id="register-name-error" className="field-error" role="alert">{errors.name}</p>}

        <label htmlFor="register-email">Email</label>
        <input
          id="register-email" name="email" type="email" autoComplete="email" required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'register-email-error' : undefined}
        />
        {errors.email && <p id="register-email-error" className="field-error" role="alert">{errors.email}</p>}

        <label htmlFor="register-password">Password</label>
        <PasswordInput
          id="register-password"
          name="password"
          autoComplete="new-password"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? 'register-password-error' : 'password-hint'}
          minLength={8}
          required
        />
        {errors.password
          ? <p id="register-password-error" className="field-error" role="alert">{errors.password}</p>
          : <p id="password-hint" className="field-hint">Use at least 8 characters.</p>}

        {errors.form && <p className="dashboard-error" role="alert">{errors.form}</p>}
        {submitting && <LoadingStatus>Creating account…</LoadingStatus>}
        <button type="submit" disabled={submitting}>Create an account</button>
      </form>
    </>
  );
};

export default Register;
