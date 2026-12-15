import { useState } from 'react'
import AuthLayout from '../components/AuthLayout.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { navigate } from '../routes/navigation.js'
import Icon from '../components/Icon.jsx'

function SignIn() {
  const { signIn } = useAuth()
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function updateField(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setMessage('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!values.password) nextErrors.password = 'Enter your password.'

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    setIsSubmitting(true)
    setMessage('')
    try {
      await signIn(values)
      navigate('/dashboard', { replace: true })
    } catch (error) {
      setMessage(error.message || 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout
      mode="signin"
      title="Welcome back"
      description="Sign in to pick up where you left off."
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {message && <p className="form-alert" role="alert">{message}</p>}
        <div className="form-field">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={updateField}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && <span className="field-error" id="email-error" role="alert">{errors.email}</span>}
        </div>
        <div className="form-field">
          <div className="label-row">
            <label htmlFor="password">Password</label>
            <span className="label-aside">Keep it safe</span>
          </div>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={values.password}
            onChange={updateField}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'password-error' : undefined}
          />
          {errors.password && <span className="field-error" id="password-error" role="alert">{errors.password}</span>}
        </div>
        <button className="primary-button auth-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in…' : 'Sign in'}
          {!isSubmitting && <Icon name="arrow" size={17} />}
        </button>
      </form>
      <div className="auth-divider"><span>YOUR DAY, IN GOOD HANDS</span></div>
    </AuthLayout>
  )
}

export default SignIn
