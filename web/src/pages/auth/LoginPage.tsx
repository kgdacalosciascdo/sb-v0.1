import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { BrandMark } from '../../components/common/BrandMark'
import { SplashScreen } from '../../components/common/SplashScreen'
import { LoginForm } from '../../features/auth/components/LoginForm'
import { isDemoAuthenticated, setDemoAuthenticated } from '../../features/auth/utils/demoAuth'
import {
  createDemoProfileKey,
  isWelcomeIntroductionSuppressed,
} from '../../features/onboarding/welcomeIntroductionPreference'
import './login.css'

const footerNotes = {
  'Language: English': 'English is the available language in this preview.',
  Help: 'Use Try SimpleBIZ to explore the demo without an account.',
  Privacy: 'The sign-in preview stores only a browser demo-session flag.',
  Terms: 'This workspace is a demo for evaluating SimpleBIZ One.',
}

export function LoginPage() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [notice, setNotice] = useState('')
  const [splashDestination, setSplashDestination] = useState('/')
  const [showSplash, setShowSplash] = useState(false)
  const [welcomeProfileKey, setWelcomeProfileKey] = useState<string | null>(null)
  const [showWelcomeAfterSplash, setShowWelcomeAfterSplash] = useState(false)

  async function enterPreview(remember = false, identifier?: string) {
    const profileKey = await createDemoProfileKey(identifier)
    setDemoAuthenticated(remember, profileKey)
    if (!isDemoAuthenticated()) {
      setNotice('This browser could not start a demo session. Check its storage settings and try again.')
      return
    }

    const from = state?.from
    const destination = typeof from === 'string' && from.startsWith('/') && !from.startsWith('//') && !from.includes('\\')
      ? from
      : '/'

    setWelcomeProfileKey(profileKey)
    setShowWelcomeAfterSplash(!isWelcomeIntroductionSuppressed(profileKey))
    setSplashDestination(destination)
    setShowSplash(true)
  }

  function completeSplash() {
    const showWelcomeIntroduction = splashDestination === '/' && showWelcomeAfterSplash
    navigate(splashDestination, {
      replace: true,
      state: showWelcomeIntroduction
        ? { showWelcomeIntroduction: true, welcomeProfileKey }
        : null,
    })
  }

  if (showSplash) {
    return <SplashScreen onComplete={completeSplash} />
  }

  return (
    <div className="login-screen">
      <div className="login-frame">
        <section className="login-panel" aria-labelledby="login-title">
          <div className="login-shortcuts">
            <button type="button" onClick={() => setNotice('Account recovery is unavailable in the demo. Use Try SimpleBIZ to continue.')}>Forgot email?</button>
            <span aria-hidden="true">|</span>
            <button type="button" onClick={() => enterPreview()}>Try SimpleBIZ &mdash; no account needed</button>
          </div>
          <div className="login-content">
            <div className="login-heading">
              <h1 id="login-title">Sign in</h1>
              <p>to continue to Simple<span>BIZ</span> <strong>One</strong></p>
            </div>
            <LoginForm onSignIn={enterPreview} onNotice={setNotice} />
          </div>
          <BrandMark className="login-brand" showEdition={false} />
        </section>
        <footer className="login-footer">
          <button type="button" onClick={() => setNotice(footerNotes['Language: English'])}>Language: English <span aria-hidden="true">&gt;</span></button>
          <div>
            {(['Help', 'Privacy', 'Terms'] as const).map((label) => (
              <button key={label} type="button" onClick={() => setNotice(footerNotes[label])}>{label}</button>
            ))}
          </div>
        </footer>
        <p className="login-notice" role="status">{notice}</p>
      </div>
    </div>
  )
}
