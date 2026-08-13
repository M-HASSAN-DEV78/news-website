const DEFAULT_API_BASE_URL = 'http://localhost:5000/api';

function normalizeBaseUrl(value = DEFAULT_API_BASE_URL) {
  return value.replace(/\/+$/, '');
}

const API_BASE_URL = normalizeBaseUrl(import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL);

export function getApiBaseUrl() {
  return API_BASE_URL;
}

export function getApiOrigin() {
  return API_BASE_URL.replace(/\/api\/?$/, '') || 'http://localhost:5000';
}

export function resolveMediaUrl(value) {
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith('/')) return `${getApiOrigin()}${value}`;
  return `${getApiOrigin()}/${value.replace(/^\/+/, '')}`;
}

export async function apiRequest(path, options = {}) {
  const { method = 'GET', body, query, headers = {} } = options;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${API_BASE_URL}${normalizedPath}`);

  if (query && typeof query === 'object') {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value === undefined || value === null || value === '') return;
      params.append(key, String(value));
    });
    const queryString = params.toString();
    if (queryString) {
      url.search = queryString;
    }
  }

  const requestOptions = {
    method,
    headers: {
      ...(body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...headers,
    },
    credentials: 'include',
  };

  if (body !== undefined && body !== null && !(body instanceof FormData)) {
    requestOptions.body = JSON.stringify(body);
  } else if (body instanceof FormData) {
    requestOptions.body = body;
  }

  const response = await fetch(url, requestOptions);
  const contentType = response.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const payload = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (payload && typeof payload === 'object' && (payload.message || payload.error)) ||
      'Request failed';
    throw new Error(message);
  }

  return payload;
}
