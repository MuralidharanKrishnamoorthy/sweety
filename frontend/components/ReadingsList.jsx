const ReadingsList = ({ readings, search, onEdit, onDelete, deletingId, formOpen }) => {
  if (readings.length === 0) {
    return <p className="dashboard-status dashboard-message">
      {search ? 'No readings match your search.' : 'No readings yet. Use Add reading to log your first one.'}
    </p>;
  }

  return (
    <div className="table-scroll" role="region" aria-label="Reading history table" tabIndex={0}>
      <table>
        <thead>
          <tr><th scope="col">Date</th><th scope="col">Time slot</th><th scope="col">Glucose (mg/dl)</th><th scope="col">Actions</th></tr>
        </thead>
        <tbody>
          {readings.map((reading) => (
            <tr key={reading.id}>
              <td><time dateTime={reading.date}>{reading.date}</time></td>
              <td>{reading.slot}</td>
              <td className="reading-value">{reading.value}</td>
              <td>
                <div className="dashboard-actions">
                  <button className="reading-icon-action" type="button" aria-label="Edit reading" title="Edit reading" disabled={formOpen || Boolean(deletingId)} onClick={() => onEdit(reading)}>
                    <span className="reading-edit-icon" aria-hidden="true" />
                  </button>
                  <button className="reading-icon-action delete-reading-action" type="button" aria-label="Delete reading" title="Delete reading" disabled={formOpen || Boolean(deletingId)} onClick={() => onDelete(reading)}>
                    <span className="reading-delete-icon" aria-hidden="true" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReadingsList;
