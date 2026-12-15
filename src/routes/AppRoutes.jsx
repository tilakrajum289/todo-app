import { useEffect } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { TodoProvider } from '../context/TodoContext.jsx'
import Dashboard from '../pages/Dashboard.jsx'
import NotFound from '../pages/NotFound.jsx'
import SignIn from '../pages/SignIn.jsx'
import SignUp from '../pages/SignUp.jsx'
import { navigate, usePathname } from './navigation.js'

function Redirect({ to }) {
  useEffect(() => {
    navigate(to, { replace: true })
  }, [to])
  return null
}

function AppRoutes() {
  const pathname = usePathname()
  const { user } = useAuth()

  if (pathname === '/') {
    return <Redirect to={user ? '/dashboard' : '/signin'} />
  }

  if (pathname === '/dashboard') {
    if (!user) return <Redirect to="/signin" />
    return (
      <TodoProvider key={user.id} userId={user.id}>
        <Dashboard />
      </TodoProvider>
    )
  }

  if (pathname === '/signin') {
    return user ? <Redirect to="/dashboard" /> : <SignIn />
  }

  if (pathname === '/signup') {
    return user ? <Redirect to="/dashboard" /> : <SignUp />
  }

  return <NotFound />
}

export default AppRoutes
