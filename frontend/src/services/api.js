const BASE_URL = 'http://localhost:5000/api';

const request = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Request failed');
    }
    return data;
  } catch (err) {
    throw err;
  }
};

export const loginUser = (username) =>
  request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username }),
  });

export const getMessages = () => request('/messages');
