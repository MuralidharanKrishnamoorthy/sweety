import { useEffect, useState } from 'react';
import { get } from '../service/api.service.js';

const useFetch = (url) => {
  const [result, setResult] = useState(null);
  const [revision, setRevision] = useState(0);
  const current = result?.url === url && result.revision === revision ? result : null;

  useEffect(() => {
    if (!url) return undefined;

    let active = true;

    async function loadData() {
      try {
        const data = await get(url);
        if (active) setResult({ url, revision, data });
      } catch (error) {
        if (active) setResult({ url, revision, error });
      }
    }

    loadData();

    return () => { active = false; };
  }, [url, revision]);

  return {
    data: current?.data,
    error: current?.error,
    loading: Boolean(url && !current),
    refresh: () => setRevision((current) => current + 1),
  };
};

export default useFetch;
