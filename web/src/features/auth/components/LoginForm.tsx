import { useState, type FormEvent } from 'react'
import { Eye, EyeOff } from 'lucide-react'

interface LoginFormProps {
  onSignIn: (remember: boolean, identifier: string) => void
  onNotice: (message: string) => void
}

function isValidIdentifier(value: string) {
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return true
  const phone = value.replace(/[\s().-]/g, '')
  return /^\+?\d{7,15}$/.test(phone)
}

export function LoginForm({ onSignIn, onNotice }: LoginFormProps) {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [enteringPassword, setEnteringPassword] = useState(false)
  const [error, setError] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onNotice('')
    if (enteringPassword) {
      if (password.trim()) onSignIn(remember, identifier.trim())
      else setError('Enter a preview password.')
      return
    }

    if (!isValidIdentifier(identifier.trim())) {
      setError('Enter a valid email address or phone number.')
      return
    }
    setError('')
    setEnteringPassword(true)
  }

  function goBack() {
    setEnteringPassword(false)
    setPassword('')
    setShowPassword(false)
    setError('')
    onNotice('')
  }

  return (
    <form className="login-form" noValidate onSubmit={submit}>
      {enteringPassword ? (
        <div key="password">
          <label htmlFor="login-password">Preview password</label>
          <div className="login-password-field">
            <input
              aria-describedby={error ? 'login-error login-preview-hint' : 'login-preview-hint'}
              aria-invalid={Boolean(error)}
              autoComplete="off"
              autoFocus
              id="login-password"
              onChange={(event) => setPassword(event.target.value)}
              type={showPassword ? 'text' : 'password'}
              value={password}
            />
            <button
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((visible) => !visible)}
              type="button"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <p className="login-preview-hint" id="login-preview-hint">Enter any sample password for the demo.</p>
          <label className="login-remember"><input checked={remember} onChange={(event) => setRemember(event.target.checked)} type="checkbox" /> Remember me</label>
        </div>
      ) : (
        <div key="identifier">
          <label htmlFor="login-identifier">Email or phone</label>
          <input
            aria-describedby={error ? 'login-error' : undefined}
            aria-invalid={Boolean(error)}
            autoComplete="username"
            id="login-identifier"
            onChange={(event) => setIdentifier(event.target.value)}
            type="text"
            value={identifier}
          />
        </div>
      )}
      {error && <p className="login-error" id="login-error" role="alert">{error}</p>}
      <div className="login-actions">
        {enteringPassword ? (
          <button type="button" onClick={goBack}>Back</button>
        ) : (
          <button type="button" onClick={() => onNotice('Account creation is unavailable in the demo. Use Try SimpleBIZ to get started.')}>Create free account</button>
        )}
        <button className="login-next" type="submit">{enteringPassword ? 'Sign in' : 'Next'}</button>
      </div>
    </form>
  )
}
