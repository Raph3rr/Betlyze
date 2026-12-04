import PredictionsView from '../components/PredictionsView'

export default function Predictions() {
  return (
    <div className="mx-auto max-w-3xl">
      <header>
        <p className="text-xs font-bold uppercase tracking-[.18em] text-brand-soft">Match intelligence</p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">AI predictions</h1>
        <p className="mt-3 max-w-xl text-paper/75">Pick a day, pick an odds category, then open a pick to see its games, the reasoning behind each one, and book them.</p>
      </header>
      <PredictionsView />
    </div>
  )
}
