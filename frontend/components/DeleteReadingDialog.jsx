import LoadingStatus from './LoadingStatus.jsx';
import Modal from './Modal.jsx';

const DeleteReadingDialog = ({ reading, deleting, error, onCancel, onConfirm }) => {
  return (
    <Modal titleId="delete-reading-heading" descriptionId="delete-reading-description" busy={deleting} onCancel={onCancel}>
      <h2 id="delete-reading-heading">Delete this reading?</h2>
      <p id="delete-reading-description">
        {reading.slot} on <time dateTime={reading.date}>{reading.date}</time> · {reading.value} mg/dl
      </p>
      {error && <p className="dashboard-error" role="alert">{error}</p>}
      {deleting && <LoadingStatus>Deleting reading…</LoadingStatus>}
      <div className="dashboard-actions dialog-actions">
        <button type="button" disabled={deleting} onClick={onCancel}>Cancel</button>
        <button className="primary-action" type="button" disabled={deleting} onClick={onConfirm}>Delete reading</button>
      </div>
    </Modal>
  );
};

export default DeleteReadingDialog;
