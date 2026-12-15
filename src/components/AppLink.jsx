import { navigate } from '../routes/navigation.js'

function AppLink({ to, children, className, ...linkProps }) {
  function handleClick(event) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return

    event.preventDefault()
    navigate(to)
  }

  return (
    <a href={to} className={className} onClick={handleClick} {...linkProps}>
      {children}
    </a>
  )
}

export default AppLink
