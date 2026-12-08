export function validateAuthForm(form) {
  const { name, email, password } = form.elements;
  const errors = {};

  if (name && !name.value.trim()) {
    errors.name = 'Please enter your name.';
  }

  if (!email.value.trim()) {
    errors.email = 'Please enter your email.';
  } else if (email.validity.typeMismatch) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!password.value.trim()) {
    errors.password = 'Please enter your password.';
  } else if (password.minLength > 0 && password.value.length < password.minLength) {
    errors.password = `Password must be at least ${password.minLength} characters long.`;
  }

  return errors;
}
