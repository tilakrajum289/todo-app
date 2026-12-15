import AppLink from './AppLink.jsx'

function AuthLayout({ mode, title, description, children }) {
  const isSignUp = mode === 'signup'

  return (
    <main className="auth-shell">
      <section className="auth-story">
        <AppLink to="/signin" className="brand brand-light">
          <span className="brand-mark">m</span>
          <span>momentum</span>
        </AppLink>
        <div className="story-copy">
          <span className="eyebrow eyebrow-light">A little more intention</span>
          <h1>Make room for what matters.</h1>
          <p>A calmer way to organize your day, one small step at a time.</p>
        </div>
        <div className="story-note">
          <span className="story-note-icon"><span>✳</span></span>
          <span><strong>Small steps add up.</strong><br />Keep your focus close and your day in motion.</span>
        </div>
        <span className="story-orbit orbit-one" />
        <span className="story-orbit orbit-two" />
      </section>

      <section className="auth-panel">
        <div className="auth-mobile-brand">
          <AppLink to="/signin" className="brand">
            <span className="brand-mark">m</span>
            <span>momentum</span>
          </AppLink>
        </div>
        <div className="auth-card">
          <div className="auth-heading">
            <span className="eyebrow">{isSignUp ? 'GET STARTED' : 'WELCOME BACK'}</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          {children}
          <p className="auth-switch">
            {isSignUp ? 'Already have an account?' : 'New to momentum?'}{' '}
            <AppLink to={isSignUp ? '/signin' : '/signup'}>
              {isSignUp ? 'Sign in' : 'Create an account'}
            </AppLink>
          </p>
        </div>
        <p className="auth-footnote">A little progress, every day.</p>
      </section>
    </main>
  )
}

export default AuthLayout
