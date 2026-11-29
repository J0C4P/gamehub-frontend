import { Link } from 'react-router'

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-titulo uppercase">
      <span aria-hidden="true" className="size-5 border-2 border-borde bg-acento shadow-dura-sm" />
      Game Hub
    </Link>
  )
}

export default Logo
