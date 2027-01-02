import { createRootRoute, Link, Outlet } from '@tanstack/react-router'

import { BUTTON_CLASS } from '@/components/ui/button.styles'

export const Route = createRootRoute({ component: Outlet, notFoundComponent: NotFound })

function NotFound() {
  return (
    <main className="wrap grid min-h-svh content-center justify-items-start gap-5">
      <h1 className="text-title font-semibold">That page isn’t on the desk</h1>
      <p className="text-muted">
        Nothing lives at this address. Everything else is one click away.
      </p>
      <Link to="/" className={BUTTON_CLASS}>
        Back to the desk
      </Link>
    </main>
  )
}
