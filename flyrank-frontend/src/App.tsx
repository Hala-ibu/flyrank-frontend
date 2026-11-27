import { useState, type FormEvent } from 'react'
import {
  REGIONS,
  validateProfile,
  type ProfileErrors,
  type ProfileInput,
} from './profile-validation.mjs'
import './App.css'

const INITIAL_PROFILE: ProfileInput = {
  name: '',
  email: '',
  region: 'Europe',
}

const STORAGE_KEY = 'northstar-profile-settings'

function loadSavedProfile(): ProfileInput {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return INITIAL_PROFILE
    const parsed = JSON.parse(saved) as ProfileInput
    return validateProfile(parsed).values ?? INITIAL_PROFILE
  } catch {
    return INITIAL_PROFILE
  }
}

export default function App() {
  const [profile, setProfile] = useState<ProfileInput>(loadSavedProfile)
  const [errors, setErrors] = useState<ProfileErrors>({})
  const [saved, setSaved] = useState(false)
  const [storageError, setStorageError] = useState(false)

  function updateField(field: keyof ProfileInput, value: string) {
    setProfile((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setSaved(false)
    setStorageError(false)
  }

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = validateProfile(profile)
    setErrors(result.errors)

    if (!result.values) {
      setSaved(false)
      return
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(result.values))
      setProfile(result.values)
      setStorageError(false)
      setSaved(true)
    } catch {
      setSaved(false)
      setStorageError(true)
    }
  }

  const hasErrors = Object.keys(errors).length > 0

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Northstar home">
          <span className="brand-mark">N</span>
          <span>northstar</span>
        </a>
        <span className="account-chip"><span className="avatar">H</span> Hala</span>
      </header>

      <div className="content">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Workspace</a><span aria-hidden="true">/</span><span>Settings</span>
        </nav>
        <div className="page-heading">
          <div>
            <p className="eyebrow">YOUR ACCOUNT</p>
            <h1>Profile settings</h1>
            <p className="intro">Keep your personal details up to date.</p>
          </div>
          <div className="heading-icon" aria-hidden="true">✳</div>
        </div>

        <div className="settings-layout">
          <aside className="side-card">
            <span className="side-label">SETTINGS</span>
            <a className="side-link selected" href="#profile"><span aria-hidden="true">◉</span> Profile</a>
            <a className="side-link" href="#notifications"><span aria-hidden="true">◌</span> Notifications</a>
            <a className="side-link" href="#security"><span aria-hidden="true">◇</span> Security</a>
            <div className="side-divider" />
            <p className="help-title">Need a hand?</p>
            <p className="help-copy">Our team is here if you have questions about your account.</p>
            <a className="help-link" href="mailto:hello@example.com">Contact support <span aria-hidden="true">↗</span></a>
          </aside>

          <section className="form-card" id="profile" aria-labelledby="profile-title">
            <div className="card-heading">
              <div>
                <h2 id="profile-title">Personal information</h2>
                <p>Manage the details associated with your profile.</p>
              </div>
              <span className="private-note"><span aria-hidden="true">◈</span> Private</span>
            </div>

            <form onSubmit={saveProfile} noValidate>
              {hasErrors && (
                <div className="error-summary" role="alert" aria-live="assertive">
                  <strong>Check the highlighted fields before saving.</strong>
                  <ul>
                    {errors.name && <li><a href="#full-name">Name: {errors.name}</a></li>}
                    {errors.email && <li><a href="#email">Email: {errors.email}</a></li>}
                    {errors.region && <li><a href="#region">Region: {errors.region}</a></li>}
                  </ul>
                </div>
              )}

              <div className="form-grid">
                <div className="field full-width">
                  <label htmlFor="full-name">Full name</label>
                  <input id="full-name" name="name" autoComplete="name" required value={profile.name}
                    aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : 'name-hint'}
                    onChange={(event) => updateField('name', event.target.value)} placeholder="Your name" />
                  {errors.name
                    ? <span className="field-error" id="name-error">{errors.name}</span>
                    : <span className="field-hint" id="name-hint">Use at least 2 characters. Leading and trailing spaces are removed.</span>}
                </div>
                <div className="field full-width">
                  <label htmlFor="email">Email address</label>
                  <input id="email" name="email" type="email" autoComplete="email" required value={profile.email}
                    aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined}
                    onChange={(event) => updateField('email', event.target.value)} placeholder="you@example.com" />
                  {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
                </div>
                <div className="field full-width">
                  <label htmlFor="region">Region</label>
                  <select id="region" name="region" value={profile.region} required
                    aria-invalid={Boolean(errors.region)} aria-describedby={errors.region ? 'region-error' : undefined}
                    onChange={(event) => updateField('region', event.target.value)}>
                    {REGIONS.map((region) => <option key={region} value={region}>{region}</option>)}
                  </select>
                  {errors.region && <span className="field-error" id="region-error">{errors.region}</span>}
                </div>
              </div>

              <div className="form-footer">
                <p className={saved ? 'save-status saved' : 'save-status'} role="status" aria-live="polite">
                  {storageError
                    ? 'Your browser could not save these changes. Check storage access and try again.'
                    : saved
                      ? 'Your settings are saved in this browser.'
                      : 'Your information is only visible to you.'}
                </p>
                <button type="submit">Save changes <span aria-hidden="true">→</span></button>
              </div>
            </form>
          </section>
        </div>
        <footer className="page-footer">Thoughtfully made for your workday <span aria-hidden="true">✳</span></footer>
      </div>
    </main>
  )
}
