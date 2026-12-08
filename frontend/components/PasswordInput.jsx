import { useState } from 'react';

const PasswordInput = ({ id, ...inputProps }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="password-input">
      <input {...inputProps} id={id} type={visible ? 'text' : 'password'} />
      <button
        type="button"
        className="password-toggle"
        aria-label={visible ? 'Hide password' : 'Show password'}
        aria-controls={id}
        onClick={() => setVisible((current) => !current)}
      >
        <span className={visible ? 'password-eye password-eye--hidden' : 'password-eye'} aria-hidden="true" />
      </button>
    </div>
  );
};

export default PasswordInput;
