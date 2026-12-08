import { useEffect, useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import { readingsApi } from '../service/api.service.js';
import ReadingForm from './ReadingForm.jsx';
import ReadingsList from './ReadingsList.jsx';
import DeleteReadingDialog from './DeleteReadingDialog.jsx';
import LoadingStatus from './LoadingStatus.jsx';

const SEARCH_DELAY_MS = 300;

const ReadingsView = () => {
  const [searchInput, setSearchInput] = useState('');
  const [{ page, search }, setQuery] = useState({ page: 1, search: '' });
  const searchPending = searchInput.trim() !== search;
  const { data, error: fetchError, loading, refresh } = useFetch(readingsApi.listUrl(page, search));
  const readings = data?.readings;
  const pagination = data?.pagination;
  const [form, setForm] = useState(null);
  const [deleteError, setDeleteError] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const message = fetchError
    ? fetchError.response?.data?.message || 'Could not load readings. Please try again.'
    : '';

  useEffect(() => {
    const term = searchInput.trim();
    if (term === search) return undefined;

    const timeout = setTimeout(() => setQuery({ page: 1, search: term }), SEARCH_DELAY_MS);

    return () => clearTimeout(timeout);
  }, [searchInput, search]);

  function setPage(nextPage) {
    setQuery({ page: nextPage, search });
  }

  async function saveReading(fields) {
    const { reading: initialReading } = form;
    if (initialReading) {
      await readingsApi.update(initialReading.id, fields);
    } else {
      await readingsApi.add(fields);
    }

    setForm(null);
    refresh();
  }

  async function deleteReading(id) {
    setDeleteError('');
    setDeletingId(id);

    try {
      await readingsApi.remove(id);
      setPendingDelete(null);
      const lastPage = Math.max(1, Math.ceil((pagination.total - 1) / pagination.limit));
      if (page > lastPage) {
        setPage(lastPage);
      } else {
        refresh();
      }
    } catch (error) {
      setDeleteError(error.response?.data?.message || 'Could not delete the reading. Please try again.');
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="dashboard-panel" aria-labelledby="readings-heading">
      <header className="dashboard-hero section-heading">
        <h1 id="readings-heading">Readings</h1>
        {!form && readings && <button className="primary-action" type="button" disabled={Boolean(deletingId)} onClick={() => setForm({})}>
          <span className="add-reading-icon" aria-hidden="true">+</span> Add reading
        </button>}
      </header>
      {form && <ReadingForm
        key={form.reading?.id ?? 'new'}
        initialReading={form.reading}
        onSave={saveReading}
        onCancel={() => setForm(null)}
      />}
      <section className="dashboard-card readings-card" aria-labelledby="reading-history-heading">
        <div className="dashboard-card-heading section-heading">
          <div>
            <h2 id="reading-history-heading">Reading history</h2>
            {pagination && !searchPending && <span className="dashboard-meta">{pagination.total} {search ? 'matching' : 'total'}</span>}
          </div>
          <div className="readings-search">
            <label htmlFor="readings-search">Search readings</label>
            <input
              id="readings-search"
              type="search"
              value={searchInput}
              placeholder="Date, time slot, or glucose"
              onChange={(event) => setSearchInput(event.target.value)}
            />
          </div>
        </div>
        {message && !searchPending && <p className="dashboard-error dashboard-message" role="alert">{message}</p>}
        {(searchPending || loading) && <LoadingStatus>{searchPending || search ? 'Searching readings…' : 'Loading readings…'}</LoadingStatus>}
        {readings && !searchPending && <ReadingsList readings={readings} search={search} onEdit={(reading) => setForm({ reading })} onDelete={(reading) => {
          setDeleteError('');
          setPendingDelete(reading);
        }} deletingId={deletingId} formOpen={Boolean(form)} />}
        {pagination && !searchPending && (pagination.totalPages > 1 || page > 1) && (
          <nav className="dashboard-actions readings-pagination" aria-label="Readings pages">
            <button type="button" disabled={page <= 1 || Boolean(form || deletingId)} onClick={() => setPage(page - 1)}>
              Previous
            </button>
            <span>Page {page} of {Math.max(page, pagination.totalPages)}</span>
            <button type="button" disabled={page >= pagination.totalPages || Boolean(form || deletingId)} onClick={() => setPage(page + 1)}>
              Next
            </button>
          </nav>
        )}
      </section>
      {pendingDelete && <DeleteReadingDialog
        reading={pendingDelete}
        deleting={Boolean(deletingId)}
        error={deleteError}
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => deleteReading(pendingDelete.id)}
      />}
    </section>
  );
};

export default ReadingsView;
