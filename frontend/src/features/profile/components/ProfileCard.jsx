import { Avatar } from '../../../shared/components/Avatar';
import { Button } from '../../../shared/components/Button';
import { Input } from '../../../shared/components/Input';
import { Loader } from '../../../shared/components/Loader';
import { useProfile } from '../hooks/useProfile';

export function ProfileCard() {
  const {
    user,
    values,
    fieldErrors,
    isSaving,
    error,
    successMessage,
    isDirty,
    maxBioLength,
    handleChange,
    handleSubmit,
  } = useProfile();

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-surface p-8 text-center">
        <Loader size="md" label="Loading profile..." />
        <p className="text-sm text-muted">No profile details available yet.</p>
      </div>
    );
  }

  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-text">Profile</h1>
        <p className="text-sm text-muted">Manage how you appear to others on Banterly.</p>
      </div>

      <div className="flex flex-col gap-8 rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <Avatar src={user.avatarUrl} name={user.name} email={user.email} size="lg" />
          <div className="min-w-0">
            <p className="truncate text-lg font-semibold text-text">{user.name}</p>
            <p className="truncate text-sm text-muted">{user.email}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-error/40 bg-error/10 px-4 py-3 text-sm text-error"
            >
              {error}
            </div>
          )}

          {successMessage && (
            <div
              role="status"
              className="rounded-lg border border-link/40 bg-primary/15 px-4 py-3 text-sm text-link"
            >
              {successMessage}
            </div>
          )}

          <div className="flex flex-col gap-4">
            <Input
              id="profile-name"
              name="name"
              type="text"
              label="Name"
              placeholder="Your display name"
              value={values.name}
              onChange={handleChange}
              error={fieldErrors.name}
              disabled={isSaving}
            />

            <Input
              id="profile-bio"
              name="bio"
              label="Bio"
              multiline
              rows={4}
              placeholder="Add a short bio about yourself..."
              value={values.bio}
              onChange={handleChange}
              error={fieldErrors.bio}
              helperText={
                !fieldErrors.bio
                  ? `${values.bio.length}/${maxBioLength} characters${
                      values.bio.trim().length === 0 ? ' · Empty bio' : ''
                    }`
                  : undefined
              }
              disabled={isSaving}
            />
          </div>

          <div className="flex justify-end">
            <Button
              type="submit"
              isLoading={isSaving}
              disabled={!isDirty}
              className="w-full sm:w-auto sm:min-w-[160px]"
            >
              {isSaving ? 'Saving...' : 'Save changes'}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
