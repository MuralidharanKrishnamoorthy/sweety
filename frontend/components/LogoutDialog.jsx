import { useState } from 'react';
import LoadingStatus from './LoadingStatus.jsx';
import Modal from './Modal.jsx';

const LogoutDialog = ({ onLogout, onCancel }) => {
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState('');

  async function confirmLogout() {
    setError('');
    setLoggingOut(true);

    try {
      await onLogout();
    } catch (error) {
      setError(error.response?.data?.message || 'Could not log out. Please try again.');
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <Modal titleId="logout-heading" descriptionId="logout-description" busy={loggingOut} onCancel={onCancel}>
      <h2 id="logout-heading">Log out of Sweety?</h2>
      <p id="logout-description">You’ll need to sign in again to view your readings.</p>
      {error && <p className="dashboard-error" role="alert">{error}</p>}
      {loggingOut && <LoadingStatus>Logging out…</LoadingStatus>}
      <div className="dashboard-actions dialog-actions">
        <button type="button" disabled={loggingOut} onClick={onCancel}>Cancel</button>
        <button className="primary-action" type="button" disabled={loggingOut} onClick={confirmLogout}>Log out</button>
      </div>
    </Modal>
  );
};

export default LogoutDialog;
