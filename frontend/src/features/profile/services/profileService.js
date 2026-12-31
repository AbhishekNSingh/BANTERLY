import { api } from '../../../shared/lib/api';

export const profileService = {
  async updateProfile({ name, bio }) {
    const response = await api.patch('/users/profile', { name, bio });
    return response.data;
  },
};
