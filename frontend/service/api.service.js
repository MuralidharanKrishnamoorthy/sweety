import axios from 'axios';

const client = axios.create({
  baseURL: '/api',
  withCredentials: true,
});

const READINGS_PATH = '/readings';
const AUTH_TIMEOUT_MS = 10000;

async function request(method, url, data, timeout) {
  const response = await client.request({ method, url, data, timeout });

  return response.data;
}

export function get(url) {
  return request('get', url);
}

export const authApi = {
  register: (details) => request('post', '/register', details, AUTH_TIMEOUT_MS),
  login: (credentials) => request('post', '/login', credentials, AUTH_TIMEOUT_MS),
  session: () => get('/session'),
  logout: () => request('post', '/logout'),
};

export const readingsApi = {
  listUrl: (page, search) => {
    const query = new URLSearchParams({ page });
    if (search) query.set('search', search);

    return `${READINGS_PATH}?${query}`;
  },
  add: (reading) => request('post', READINGS_PATH, reading),
  update: (id, reading) => request('patch', `${READINGS_PATH}/${encodeURIComponent(id)}`, reading),
  remove: (id) => request('delete', `${READINGS_PATH}/${encodeURIComponent(id)}`),
};

export const reportsApi = {
  url: (type, date) => `/reports/${type}?${new URLSearchParams({ date })}`,
};
