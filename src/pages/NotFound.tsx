import { Link } from 'react-router-dom'
import Seo from '@/components/Seo'
import BookButton from '@/components/BookButton'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="That page couldn't be found." path="/404" />
      <section className="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="eyebrow">
          <span className="rule" aria-hidden="true" /> Error 404
        </p>
        <h1 className="mt-5 text-5xl sm:text-6xl">Lost the thread</h1>
        <p className="mt-5 max-w-md text-ink-muted">
          That page took a walk. Let&rsquo;s get you back to a fresh cut.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn-primary">
            Back home
          </Link>
          <BookButton variant="outline" source="404" />
        </div>
      </section>
    </>
  )
}
