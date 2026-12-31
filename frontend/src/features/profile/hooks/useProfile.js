import { useContext, useEffect, useState } from 'react';
import { useAuth } from '../../auth/hooks/useAuth';
import { ProfileContext } from '../state/ProfileContext';
import { profileService } from '../services/profileService';
import { getErrorMessage } from '../../../shared/lib/api';

const MAX_BIO_LENGTH = 200;

function validateProfile(values) {
  const errors = {};
  const name = values.name.trim();

  if (!name) {
    errors.name = 'Name is required.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (values.bio.length > MAX_BIO_LENGTH) {
    errors.bio = `Bio must be ${MAX_BIO_LENGTH} characters or less.`;
  }

  return errors;
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }

  const { user, setUser, fetchCurrentUser } = useAuth();
  const {
    isSaving,
    error,
    successMessage,
    setIsSaving,
    setError,
    setSuccessMessage,
    resetFeedback,
  } = context;

  const [values, setValues] = useState({
    name: user?.name ?? '',
    bio: user?.bio ?? '',
  });
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    setValues({
      name: user?.name ?? '',
      bio: user?.bio ?? '',
    });
  }, [user?.name, user?.bio]);

  const isDirty =
    values.name.trim() !== (user?.name ?? '').trim() || values.bio !== (user?.bio ?? '');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev));
    if (error || successMessage) {
      resetFeedback();
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validateProfile(values);

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSaving(true);
    resetFeedback();

    try {
      const payload = {
        name: values.name.trim(),
        bio: values.bio.trim(),
      };
      const data = await profileService.updateProfile(payload);

      if (data?.user) {
        setUser(data.user);
      } else {
        await fetchCurrentUser();
      }

      setSuccessMessage('Profile updated.');
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update profile. Please try again.'));
    } finally {
      setIsSaving(false);
    }
  };

  return {
    user,
    values,
    fieldErrors,
    isSaving,
    error,
    successMessage,
    isDirty,
    maxBioLength: MAX_BIO_LENGTH,
    handleChange,
    handleSubmit,
  };
}
