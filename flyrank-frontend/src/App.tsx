import { useState, type FormEvent } from 'react'
import './App.css'

type Profile = {
  name: string
  email: string
  region: string
}

export default function App() {
  const [profile, setProfile] = useState<Profile>({
    name: '',
    email: '',
    region: 'Europe',
  })
  const [saved, setSaved] = useState(false)

  function updateField(field: keyof Profile, value: string) {
    setProfile((current) => ({ ...current, [field]: value }))
    setSaved(false)
  }

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaved(true)
  }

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

            <form onSubmit={saveProfile}>
              <div className="form-grid">
                <div className="field full-width">
                  <label htmlFor="full-name">Full name</label>
                  <input id="full-name" name="name" autoComplete="name" required value={profile.name}
                    onChange={(event) => updateField('name', event.target.value)} placeholder="Your name" />
                  <span className="field-hint">This is how your name will appear in the workspace.</span>
                </div>
                <div className="field full-width">
                  <label htmlFor="email">Email address</label>
                  <input id="email" name="email" type="email" autoComplete="email" required value={profile.email}
                    onChange={(event) => updateField('email', event.target.value)} placeholder="you@example.com" />
                </div>
                <div className="field full-width">
                  <label htmlFor="region">Region</label>
                  <select id="region" name="region" value={profile.region}
                    onChange={(event) => updateField('region', event.target.value)}>
                    <option>Europe</option>
                    <option>North America</option>
                    <option>Asia Pacific</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="form-footer">
                <p className="save-status" role="status" aria-live="polite">
                  {saved ? 'Your settings have been saved.' : 'Your information is only visible to you.'}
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
