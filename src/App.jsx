import { Outlet } from 'react-router-dom'

/**
 * Root App component
 * This component can be used as a layout wrapper if needed.
 * Currently, routing is handled directly in src/router/index.jsx
 */
function App() {
  return <Outlet />
}

export default App
