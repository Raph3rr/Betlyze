import PredictionsView from '../components/PredictionsView'

export default function Predictions() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="betlyze-sport-card betlyze-sport-card--predictions rounded-2xl border border-line p-6 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-brand-soft">Match intelligence</p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">AI predictions</h1>
        <p className="mt-3 max-w-xl text-paper/75">Pick a day, pick an odds category, then open a pick to see its games, the reasoning behind each one, and book them.</p>
      </div>
      <PredictionsView />
    </div>
  )
}
