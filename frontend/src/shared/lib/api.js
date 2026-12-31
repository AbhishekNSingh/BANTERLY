import axios from 'axios';

export const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Extracts a user-facing error message from an Axios error response
 * matching the backend `{ success: false, message }` contract.
 */
export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (axios.isCancel(error) || error?.name === 'CanceledError' || error?.code === 'ERR_CANCELED') {
    return null;
  }
  const serverMessage = error?.response?.data?.message;
  if (typeof serverMessage === 'string' && serverMessage.trim().length > 0) {
    return serverMessage;
  }
  if (error?.message === 'Network Error') {
    return 'Unable to reach the server. Please check your connection.';
  }
  return fallback;
}
