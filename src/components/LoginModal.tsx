import { type ChangeEvent, type FormEvent, useEffect, useRef, useState } from 'react'
import { submitPortalAccessRequest } from '../lib/api'
import { type AuthMode, useUiStore } from '../stores/uiStore'

export function LoginModal() {
  const mode = useUiStore((state) => state.authMode)
  const setMode = useUiStore((state) => state.setAuthMode)
  const closeLogin = useUiStore((state) => state.closeLogin)
  const openLegalModal = useUiStore((state) => state.openLegalModal)

  const panelRef = useRef<HTMLDivElement>(null)
  const [animPhase, setAnimPhase] = useState<'idle' | 'out' | 'in'>('idle')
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

  // Focus trap + ESC + body scroll lock
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement
    document.body.style.overflow = 'hidden'

    const panel = panelRef.current
    const getFocusable = () =>
      panel?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])',
      )

    const firstFocusable = getFocusable()?.[0]
    firstFocusable?.focus()

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { closeLogin(); return }
      if (e.key !== 'Tab') return
      const focusable = getFocusable()
      if (!focusable || focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus()
      }
    }

    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
      previouslyFocused?.focus()
    }
  }, [closeLogin])

  const switchMode = (next: AuthMode) => {
    if (animPhase !== 'idle') return
    setAnimPhase('out')
    setTimeout(() => {
      setMode(next)
      setNotice('')
      setForm({
        fullName: '',
        phoneNumber: '',
        email: '',
        password: '',
        confirmPassword: '',
        acceptedPrivacyPolicy: false,
      })
      setAnimPhase('in')
      setTimeout(() => setAnimPhase('idle'), 335)
    }, 215)
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setForm((c) => ({ ...c, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (mode === 'signup' && !form.acceptedPrivacyPolicy) {
      setNotice('Please agree to the Privacy Policy before creating an account.')
      return
    }
    setIsSubmitting(true)
    try {
      const res = await submitPortalAccessRequest({
        mode,
        email: form.email,
        fullName: form.fullName || undefined,
        phoneNumber: form.phoneNumber || undefined,
      })
      setNotice(res.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) closeLogin()
  }

  return (
    <div
      className="login-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={handleBackdropClick}
    >
      <div ref={panelRef} className="login-modal__panel">

        {/* ── Left: static brand panel — never changes ── */}
        <aside className="login-modal__brand" aria-hidden="true">
          <div className="login-modal__brand-top">
            <img
              className="brand-mark brand-mark--spin login-modal__logo"
              src="/reference/logo.png"
              alt=""
            />
            <div>
              <p className="login-modal__eyebrow">Client portal</p>
              <strong className="login-modal__brand-name">Press Archer Franklin Co.</strong>
            </div>
          </div>

          <h2 className="login-modal__headline">Your financial partner in Botswana</h2>
          <p className="login-modal__lead">
            Access and manage your financial journey with Press Archer Franklin.
          </p>

          <ul className="login-modal__checklist">
            <li>Track application progress and next steps</li>
            <li>Manage loan, finance, and service requests</li>
            <li>Keep all communication organised and clear</li>
          </ul>
        </aside>

        {/* ── Right: form panel — only this side spins ── */}
        <section className="login-modal__form">
          <button
            type="button"
            className="login-modal__close"
            onClick={closeLogin}
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                d="M18 6 6 18M6 6l12 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {/* This div is the spin target */}
          <div
            className="login-modal__form-content"
            data-phase={animPhase !== 'idle' ? animPhase : undefined}
          >
            <div className="login-modal__form-top">
              <p className="auth-card__eyebrow">Portal access</p>
              <h2 id="auth-modal-title">
                {mode === 'signin' ? 'Sign in to continue' : 'Create your account'}
              </h2>
              <p className="auth-card__summary">
                {mode === 'signin'
                  ? 'Use your registered email and password to access the portal.'
                  : 'Set up your profile to begin with Press Archer Franklin.'}
              </p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              {mode === 'signup' && (
                <div className="auth-form__row">
                  <label className="field auth-field" htmlFor="am-fullname">
                    <span>Full Name</span>
                    <input
                      id="am-fullname"
                      type="text"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                    />
                  </label>
                  <label className="field auth-field" htmlFor="am-phone">
                    <span>Phone Number</span>
                    <input
                      id="am-phone"
                      type="tel"
                      name="phoneNumber"
                      value={form.phoneNumber}
                      onChange={handleChange}
                      placeholder="+267 76 218 763"
                    />
                  </label>
                </div>
              )}

              <label className="field auth-field" htmlFor="am-email">
                <span>Email Address</span>
                <input
                  id="am-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  autoComplete="email"
                />
              </label>

              <label className="field auth-field" htmlFor="am-password">
                <span>Password</span>
                <input
                  id="am-password"
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                />
              </label>

              {mode === 'signup' && (
                <label className="field auth-field" htmlFor="am-confirm">
                  <span>Confirm Password</span>
                  <input
                    id="am-confirm"
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                  />
                </label>
              )}

              {mode === 'signin' ? (
                <div className="auth-helper">
                  <label className="auth-checkbox">
                    <input type="checkbox" />
                    <span>Remember me</span>
                  </label>
                  <a href="/" className="auth-helper__forgot">Forgot password?</a>
                </div>
              ) : (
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
              )}

              {notice ? <p className="auth-notice">{notice}</p> : null}

              <button
                className="button button--primary button--full"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? 'Please wait...'
                  : mode === 'signin'
                    ? 'Sign In'
                    : 'Create Account'}
              </button>
            </form>

            <div className="auth-card__footer">
              <span>
                {mode === 'signin' ? "Don't have an account?" : 'Already have an account?'}
              </span>
              <button
                type="button"
                className="auth-card__switch"
                onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')}
              >
                {mode === 'signin' ? 'Create one' : 'Sign in instead'}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
