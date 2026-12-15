import { useMemo, useState } from 'react'
import AddTodoForm from '../components/AddTodoForm.jsx'
import AppLink from '../components/AppLink.jsx'
import Icon from '../components/Icon.jsx'
import TodoItem from '../components/TodoItem.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useTodos } from '../context/TodoContext.jsx'
import { navigate } from '../routes/navigation.js'

function greetingForHour(hour) {
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

function Dashboard() {
  const { user, signOut } = useAuth()
  const { todos, addTodo, toggleTodo, editTodo, deleteTodo } = useTodos()
  const [filter, setFilter] = useState('all')
  const activeCount = todos.filter((todo) => !todo.completed).length
  const completedCount = todos.length - activeCount
  const completion = todos.length ? Math.round((completedCount / todos.length) * 100) : 0
  const firstName = user.name.trim().split(/\s+/)[0]
  const today = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date())
  const visibleTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((todo) => !todo.completed)
    if (filter === 'completed') return todos.filter((todo) => todo.completed)
    return todos
  }, [filter, todos])

  function handleSignOut() {
    signOut()
    navigate('/signin', { replace: true })
  }

  const initials = user.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <AppLink to="/dashboard" className="brand">
          <span className="brand-mark">m</span>
          <span>momentum</span>
        </AppLink>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <AppLink to="/dashboard" className="nav-item nav-item-active">
            <Icon name="grid" size={17} />
            <span>My day</span>
            <span className="nav-count">{activeCount}</span>
          </AppLink>
        </nav>
        <div className="sidebar-tip">
          <span className="tip-icon"><Icon name="sparkle" size={18} /></span>
          <strong>One thing at a time</strong>
          <p>Steady progress beats a perfect plan.</p>
          <span className="tip-decoration">✳</span>
        </div>
        <div className="sidebar-bottom">
          <div className="user-avatar">{initials || 'U'}</div>
          <div className="sidebar-user">
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </div>
          <button
            className="icon-button signout-icon"
            type="button"
            aria-label="Sign out"
            title="Sign out"
            onClick={handleSignOut}
          >
            <Icon name="logout" size={17} />
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="topbar">
          <div className="mobile-brand brand">
            <span className="brand-mark">m</span>
            <span>momentum</span>
          </div>
          <div className="topbar-date">
            <Icon name="calendar" size={16} />
            <span>{today}</span>
          </div>
          <button className="signout-button" type="button" onClick={handleSignOut}>
            <Icon name="logout" size={16} />
            <span>Sign out</span>
          </button>
        </header>

        <div className="dashboard-content">
          <section className="welcome-block">
            <div>
              <span className="eyebrow">YOUR PERSONAL SPACE</span>
              <h1>{greetingForHour(new Date().getHours())}, {firstName}<span className="welcome-period">.</span></h1>
              <p>Let’s make today feel a little more manageable.</p>
            </div>
            <div className="welcome-sun" aria-hidden="true">
              <span className="sun-core" />
              <span className="sun-ray sun-ray-one" />
              <span className="sun-ray sun-ray-two" />
              <span className="sun-ray sun-ray-three" />
            </div>
          </section>

          <section className="stats-grid" aria-label="Task summary">
            <article className="stat-card stat-total">
              <div className="stat-top"><span className="stat-icon"><Icon name="list" size={17} /></span><span>ALL TASKS</span></div>
              <strong>{todos.length}</strong>
              <p>On your list</p>
            </article>
            <article className="stat-card stat-active">
              <div className="stat-top"><span className="stat-icon"><Icon name="grid" size={16} /></span><span>IN PROGRESS</span></div>
              <strong>{activeCount}</strong>
              <p>Ready when you are</p>
            </article>
            <article className="stat-card stat-done">
              <div className="stat-top"><span className="stat-icon"><Icon name="check" size={17} /></span><span>COMPLETED</span></div>
              <strong>{completedCount}</strong>
              <p>Look at you go</p>
            </article>
          </section>

          <div className="dashboard-columns">
            <section className="task-panel">
              <div className="panel-heading">
                <div>
                  <span className="eyebrow">YOUR CHECKLIST</span>
                  <h2>Today’s tasks <span className="heading-count">{activeCount}</span></h2>
                </div>
                <span className="panel-date">{today}</span>
              </div>

              <AddTodoForm onAdd={addTodo} />

              <div className="filter-row" role="group" aria-label="Filter tasks">
                {[
                  { id: 'all', label: 'All', count: todos.length },
                  { id: 'active', label: 'In progress', count: activeCount },
                  { id: 'completed', label: 'Completed', count: completedCount },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={'filter-tab' + (filter === item.id ? ' filter-active' : '')}
                    aria-pressed={filter === item.id}
                    onClick={() => setFilter(item.id)}
                  >
                    {item.label}<span>{item.count}</span>
                  </button>
                ))}
              </div>

              {visibleTodos.length > 0 ? (
                <ul className="todo-list">
                  {visibleTodos.map((todo) => (
                    <TodoItem
                      key={todo.id}
                      todo={todo}
                      onToggle={toggleTodo}
                      onEdit={editTodo}
                      onDelete={deleteTodo}
                    />
                  ))}
                </ul>
              ) : (
                <div className="empty-state">
                  <span className="empty-illustration"><Icon name={filter === 'completed' ? 'check' : 'sparkle'} size={23} /></span>
                  <h3>{filter === 'completed' ? 'Nothing completed just yet' : filter === 'active' ? 'You’re all caught up' : 'A fresh start'}</h3>
                  <p>{filter === 'completed' ? 'Finished tasks will find a home here.' : filter === 'active' ? 'Enjoy the breathing room, or add another task.' : 'No todos yet. Add your first one!'}</p>
                </div>
              )}
              <div className="list-footer">
                <span><span className="footer-dot" /> Changes save automatically</span>
                <span>{completedCount} of {todos.length} done</span>
              </div>
            </section>

            <aside className="focus-column">
              <section className="focus-card">
                <div className="focus-card-heading">
                  <span className="eyebrow">A MOMENT TO NOTICE</span>
                  <span className="focus-icon"><Icon name="sparkle" size={17} /></span>
                </div>
                <h2>You’re making<br />good progress.</h2>
                <p>Every checked box is a little promise you kept to yourself.</p>
                <div className="progress-meta">
                  <span>Today’s progress</span>
                  <strong>{completion}%</strong>
                </div>
                <div
                  className="progress-track"
                  role="progressbar"
                  aria-label="Today's completed tasks"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-valuenow={completion}
                >
                  <span style={{ width: completion + '%' }} />
                </div>
                <div className="progress-bottom">
                  <span>{completedCount} {completedCount === 1 ? 'task' : 'tasks'} completed</span>
                  <span>{activeCount} to go</span>
                </div>
                <span className="focus-orbit focus-orbit-one" />
                <span className="focus-orbit focus-orbit-two" />
              </section>

              <section className="gentle-reminder">
                <span className="reminder-mark">“</span>
                <p>You don’t have to do it all. Just the next thing.</p>
                <span className="reminder-caption">A GENTLE REMINDER</span>
              </section>

              <section className="today-card">
                <span className="today-card-icon"><Icon name="calendar" size={17} /></span>
                <div><strong>A new day, a new page.</strong><span>{today}</span></div>
              </section>
            </aside>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard
