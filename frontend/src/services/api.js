const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
const TOKEN_STORAGE_KEY = 'findit_auth_token';

export function getStoredToken() {
  return window.localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredToken(token) {
  if (token) {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
  }
}

export function clearStoredToken() {
  window.localStorage.removeItem(TOKEN_STORAGE_KEY);
}

export async function apiRequest(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  const token = getStoredToken();
  const isFormData = options.body instanceof FormData;

  const response = await fetch(url, {
    ...options,
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message = data?.error?.message || `Request failed with status ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    error.code = data?.error?.code;
    throw error;
  }

  return data;
}

// System & Auth
export const fetchHealthStatus = ({ checkDb = false } = {}) =>
  apiRequest(`/health${checkDb ? '?checkDb=true' : ''}`);

export const registerUser = (payload) =>
  apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(payload) });

export const loginUser = (payload) =>
  apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(payload) });

export const fetchAuthProfile = () => apiRequest('/auth/me');

export const updateAuthProfile = (payload) =>
  apiRequest('/auth/profile', { method: 'PATCH', body: JSON.stringify(payload) });

export const fetchDatabaseStatus = () => apiRequest('/auth/status');

// Items & Reports (Phase 4+)
export const fetchItems = (params = {}) => {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== '') {
      search.set(key, String(val));
    }
  });
  const qs = search.toString();
  return apiRequest(`/items${qs ? `?${qs}` : ''}`);
};

export const fetchMyReports = () => apiRequest('/items/mine');

export const createItemReport = (formData) =>
  apiRequest('/items', { method: 'POST', body: formData });

// Matches & Verification (Phase 4/6/8+)
export const fetchMyMatches = () => apiRequest('/matches');

export const fetchVerificationQuestions = (matchId) =>
  apiRequest(`/verification/${matchId}/questions`);

export const submitVerificationAnswers = (matchId, answers) =>
  apiRequest(`/verification/${matchId}/answers`, {
    method: 'POST',
    body: JSON.stringify({ answers }),
  });

// Notifications & Recoveries (Phase 4/9+)
export const fetchNotifications = () => apiRequest('/notifications');

export const markNotificationRead = (notificationId) =>
  apiRequest(`/notifications/${notificationId}/read`, { method: 'PATCH' });

export const fetchRecoveries = () => apiRequest('/recoveries');

export const updateRecoveryStatus = (recoveryId, payload) =>
  apiRequest(`/recoveries/${recoveryId}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });

// Admin & Agent Monitoring (Phase 4/7/10+)
export const fetchAdminOverview = () => apiRequest('/admin/overview');

export const fetchAgentLogs = (params = {}) => {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val) search.set(key, String(val));
  });
  const qs = search.toString();
  return apiRequest(`/admin/agent-logs${qs ? `?${qs}` : ''}`);
};

export const resolveAdminReview = (matchId, decision, notes) =>
  apiRequest(`/admin/matches/${matchId}/review`, {
    method: 'POST',
    body: JSON.stringify({ decision, notes }),
  });
