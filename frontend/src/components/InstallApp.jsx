import { useEffect, useState } from 'react'

export default function InstallApp() {
  const [installPrompt, setInstallPrompt] = useState(null)
  const [installHelp, setInstallHelp] = useState(false)
  const [isInstalled, setIsInstalled] = useState(false)

  useEffect(() => {
    const standalone = window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true
    if (standalone) setIsInstalled(true)
    const onBeforeInstallPrompt = (event) => { event.preventDefault(); setInstallPrompt(event) }
    const onAppInstalled = () => { setIsInstalled(true); setInstallPrompt(null); setInstallHelp(false) }
    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt)
    window.addEventListener('appinstalled', onAppInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt)
      window.removeEventListener('appinstalled', onAppInstalled)
    }
  }, [])

  const handleInstall = async () => {
    if (!installPrompt) { setInstallHelp(true); return }
    const promptEvent = installPrompt
    setInstallPrompt(null)
    await promptEvent.prompt()
    const choice = await promptEvent.userChoice
    if (choice?.outcome === 'accepted') setIsInstalled(true)
  }

  return (
    <section className="mt-6 rounded-2xl border border-line bg-panel p-5 sm:p-6">
      <h2 className="font-display text-xl font-bold">Install Betlyze</h2>
      <p className="mt-2 text-sm text-paper/70">Add Betlyze to your device for quicker access from your home screen.</p>
      <div className="mt-4">
        {isInstalled ? (
          <p className="inline-flex rounded-lg border border-brand/40 bg-brand/10 px-4 py-3 text-sm font-semibold text-brand">Betlyze is installed on this device.</p>
        ) : (
          <button onClick={handleInstall} className="rounded-lg bg-brand-deep px-5 py-3 text-sm font-bold text-white hover:bg-brand">Install app</button>
        )}
      </div>
      {installHelp && !isInstalled && (
        <div role="status" className="mt-4 rounded-xl border border-line bg-ink p-4 text-sm text-paper/80">
          <p>To install Betlyze, open your browser menu and choose <strong>Install app</strong> or <strong>Add to Home Screen</strong>.</p>
          <button onClick={() => setInstallHelp(false)} className="mt-2 text-sm font-bold text-brand hover:underline">Dismiss</button>
        </div>
      )}
    </section>
  )
}
