'use client'

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="cms-home" role="alert">
      <h1>Something went wrong</h1>
      <p>This page could not be loaded.</p>
      <button type="button" onClick={() => reset()}>
        Try again
      </button>
    </section>
  )
}
