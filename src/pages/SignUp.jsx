import { useState } from 'react'
import AuthLayout from '../components/AuthLayout.jsx'
import Icon from '../components/Icon.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { navigate } from '../routes/navigation.js'

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (
    values.password.length < 8 ||
    !/[a-z]/i.test(values.password) ||
    !/\d/.test(values.password)
  ) {
    errors.password = 'Use at least 8 characters, including a letter and a number.'
  }
  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Your passwords do not match.'
  }
  return errors
}

function SignUp() {
  const { signUp } = useAuth()
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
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
    const nextErrors = validate(values)
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    setIsSubmitting(true)
    setMessage('')
    try {
      await signUp(values)
      navigate('/dashboard', { replace: true })
    } catch (error) {
      setMessage(error.message || 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout
      mode="signup"
      title="Create your account"
      description="A more thoughtful day starts with a simple plan."
    >
      <form className="auth-form signup-form" onSubmit={handleSubmit} noValidate>
        {message && <p className="form-alert" role="alert">{message}</p>}
        <div className="form-field">
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Jordan Lee"
            maxLength={80}
            value={values.name}
            onChange={updateField}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && <span className="field-error" id="name-error" role="alert">{errors.name}</span>}
        </div>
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
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={values.password}
            onChange={updateField}
            aria-invalid={Boolean(errors.password)}
            aria-describedby="password-hint password-error"
          />
          <span className="field-hint" id="password-hint">Include at least one letter and one number.</span>
          {errors.password && <span className="field-error" id="password-error" role="alert">{errors.password}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="confirmPassword">Confirm password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="Enter your password again"
            value={values.confirmPassword}
            onChange={updateField}
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={errors.confirmPassword ? 'confirm-error' : undefined}
          />
          {errors.confirmPassword && <span className="field-error" id="confirm-error" role="alert">{errors.confirmPassword}</span>}
        </div>
        <button className="primary-button auth-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating your account…' : 'Create account'}
          {!isSubmitting && <Icon name="arrow" size={17} />}
        </button>
      </form>
    </AuthLayout>
  )
}

export default SignUp
