import { Link } from 'react-router-dom'
import PredictionsView from '../components/PredictionsView'

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl">
      <section className="betlyze-hero overflow-hidden rounded-2xl px-6 py-12 sm:px-9 sm:py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-soft">Welcome to Betlyze</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            AI football predictions, made smarter.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/80 sm:text-lg">
            Smarter sports decisions start with AI-powered football predictions, detailed match analysis and an easy-to-use bet code converter.
          </p>

          <div className="mt-9">
            <p className="mb-3 text-sm font-semibold text-paper/75">Explore Betlyze</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/converter" className="rounded-lg bg-brand-deep px-6 py-3 font-bold text-white transition hover:bg-brand">
                Use Converter
              </Link>
              <Link to="/predictions" className="rounded-lg border border-paper/40 px-6 py-3 font-semibold transition hover:border-brand hover:text-brand-soft">
                View Predictions
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16 sm:mt-20">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-brand-soft">Today's selections</p>
            <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">Top Picks for Today</h2>
          </div>
        </div>
        <PredictionsView preview />
      </section>
    </div>
  )
}
