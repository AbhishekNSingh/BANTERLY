import { api } from '../../../shared/lib/api';

export const searchService = {
  async searchUsers(query, { signal } = {}) {
    const response = await api.get('/users/search', {
      params: { q: query },
      signal,
    });
    return response.data;
  },
};
