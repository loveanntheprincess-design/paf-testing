import { type ChangeEvent, type FormEvent, useState } from 'react'
import { submitPortalAccessRequest } from '../lib/api'
import { useUiStore } from '../stores/uiStore'
import { Reveal } from './Reveal'

export function AuthPage() {
  const openLogin = useUiStore((state) => state.openLogin)
  const openLegalModal = useUiStore((state) => state.openLegalModal)
  const [notice, setNotice] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [form, setForm] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptedPrivacyPolicy: false,
  })

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = event.target
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!form.acceptedPrivacyPolicy) {
      setNotice('Please confirm that you agree to the Privacy Policy before creating an account.')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await submitPortalAccessRequest({
        mode: 'signup',
        fullName: form.fullName || undefined,
        phoneNumber: form.phoneNumber || undefined,
        email: form.email,
      })

      setNotice(response.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-hero">
        <div className="container auth-layout" id="auth-portal">
          <Reveal direction="left">
            <aside className="auth-intro">
              <div className="auth-intro__brand">
                <img
                  className="auth-intro__logo brand-mark brand-mark--spin"
                  src="/reference/logo.png"
                  alt="Press Archer Franklin logo"
                />
                <div>
                  <p className="auth-intro__eyebrow">Client portal</p>
                  <strong>Press Archer Franklin Co.</strong>
                </div>
              </div>

              <h1>Create your account</h1>
              <p className="auth-intro__summary">
                Set up your profile to begin applications and manage requests in one place.
              </p>

              <ul className="auth-checklist">
                <li>Track application progress and next steps</li>
                <li>Manage loan, finance, and service requests</li>
                <li>Keep communication with Press Archer Franklin organised</li>
              </ul>
            </aside>
          </Reveal>

          <Reveal delay={120} direction="right">
            <section className="auth-card" aria-labelledby="auth-card-title">
              <div className="auth-card__top">
                <div className="auth-card__topline">
                  <p className="auth-card__eyebrow">Portal access</p>
                  <span className="auth-card__tag">New account</span>
                </div>
                <h2 id="auth-card-title">Create your client account</h2>
                <p className="auth-card__summary">
                  Set up your profile to begin with Press Archer Franklin.
                </p>
              </div>

              <div className="auth-card__scroll scrollable-view">
                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                  <div className="auth-form__row">
                    <label className="field auth-field auth-field--half" htmlFor="signup-full-name">
                      <span>Full Name</span>
                      <input
                        id="signup-full-name"
                        type="text"
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                      />
                    </label>
                    <label className="field auth-field auth-field--half" htmlFor="signup-phone-number">
                      <span>Phone Number</span>
                      <input
                        id="signup-phone-number"
                        type="tel"
                        name="phoneNumber"
                        value={form.phoneNumber}
                        onChange={handleChange}
                        placeholder="+267 76 218 763"
                      />
                    </label>
                  </div>

                  <label className="field auth-field" htmlFor="auth-email">
                    <span>Email Address</span>
                    <input
                      id="auth-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                    />
                  </label>

                  <label className="field auth-field" htmlFor="auth-password">
                    <span>Password</span>
                    <input
                      id="auth-password"
                      type="password"
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                    />
                  </label>

                  <label className="field auth-field" htmlFor="signup-confirm-password">
                    <span>Confirm Password</span>
                    <input
                      id="signup-confirm-password"
                      type="password"
                      name="confirmPassword"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm your password"
                    />
                  </label>

                  <div className="auth-consent">
                    <label className="auth-consent__check">
                      <input
                        type="checkbox"
                        name="acceptedPrivacyPolicy"
                        checked={form.acceptedPrivacyPolicy}
                        onChange={handleChange}
                      />
                      <span className="auth-consent__tick" aria-hidden="true"></span>
                      <span>I agree to the Privacy Policy.</span>
                    </label>
                    <button
                      type="button"
                      className="auth-consent__link"
                      onClick={() => openLegalModal('privacy')}
                    >
                      View Privacy Policy
                    </button>
                  </div>

                  {notice ? <p className="auth-notice">{notice}</p> : null}

                  <button className="button button--primary button--full" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Please wait...' : 'Create Account'}
                  </button>
                </form>

                <div className="auth-card__footer">
                  <span>Already have an account?</span>
                  <button type="button" className="auth-card__switch" onClick={openLogin}>
                    Sign in instead
                  </button>
                </div>
              </div>
            </section>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
