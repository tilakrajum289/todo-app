import AppLink from '../components/AppLink.jsx'

function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">PAGE NOT FOUND</span>
      <h1>This page took a different turn.</h1>
      <p>The page you’re looking for doesn’t live here.</p>
      <AppLink className="primary-button" to="/">Back to your day</AppLink>
    </main>
  )
}

export default NotFound
