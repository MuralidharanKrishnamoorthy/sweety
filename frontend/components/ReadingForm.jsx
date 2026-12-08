import { useState } from 'react';
import LoadingStatus from './LoadingStatus.jsx';
import Modal from './Modal.jsx';

const slots = ['Morning (fasting)', 'After breakfast', 'After lunch', 'After dinner'];

const ReadingForm = ({ initialReading, onSave, onCancel }) => {
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const today = new Date().toISOString().slice(0, 10);

  async function handleSubmit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setError('');
    setSaving(true);

    try {
      await onSave({
        date: fields.get('date'),
        slot: fields.get('slot'),
        value: Number(fields.get('value')),
      });
    } catch (error) {
      setError(error.response?.data?.message || 'Could not save the reading. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal titleId="reading-form-heading" busy={saving} onCancel={onCancel}>
      <form className="reading-form" onSubmit={handleSubmit} aria-labelledby="reading-form-heading">
        <h2 id="reading-form-heading">{initialReading ? 'Edit reading' : 'Add reading'}</h2>
        <div className="reading-form-fields">
          <div>
            <label htmlFor="reading-date">Date</label>
            <input id="reading-date" name="date" type="date" max={today} defaultValue={initialReading?.date ?? today} required />
          </div>
          <div>
            <label htmlFor="reading-slot">Time slot</label>
            <select id="reading-slot" name="slot" defaultValue={initialReading?.slot ?? ''} required>
              <option value="">Select a time slot</option>
              {slots.map((slot) => <option key={slot}>{slot}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="reading-value">Glucose (mg/dl)</label>
            <input id="reading-value" name="value" type="number" min="40" max="600" step="1" defaultValue={initialReading?.value ?? ''} required />
          </div>
        </div>
        {error && <p className="dashboard-error" role="alert">{error}</p>}
        {saving && <LoadingStatus>Saving reading…</LoadingStatus>}
        <div className="dashboard-actions dialog-actions">
          <button type="button" disabled={saving} onClick={onCancel}>Cancel</button>
          <button className="primary-action" type="submit" disabled={saving}>Save reading</button>
        </div>
      </form>
    </Modal>
  );
};

export default ReadingForm;
