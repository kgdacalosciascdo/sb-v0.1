import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Rocket } from 'lucide-react'
import { WelcomeIntroductionDialog, type WelcomeIntroductionAction } from '../../components/common/WelcomeIntroductionDialog'
import { getDemoProfileKey } from '../../features/auth/utils/demoAuth'
import {
  isWelcomeIntroductionSuppressed,
  saveWelcomeIntroductionPreference,
} from '../../features/onboarding/welcomeIntroductionPreference'

export function HelpPage() {
  const navigate = useNavigate()
  const watchButton = useRef<HTMLButtonElement>(null)
  const [profileKey] = useState(() => getDemoProfileKey())
  const [doNotShowAgain, setDoNotShowAgain] = useState(() => isWelcomeIntroductionSuppressed(profileKey))
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [notice, setNotice] = useState('')

  function handleIntroductionAction(action: WelcomeIntroductionAction, suppress: boolean) {
    const notices: string[] = []
    if (!saveWelcomeIntroductionPreference(profileKey, suppress)) {
      if (suppress || profileKey) notices.push('The introduction preference could not be saved in this browser.')
    }
    const noticeMessage = notices.join(' ')
    setNotice(noticeMessage)
    setIsDialogOpen(false)

    if (action === 'watch') {
      navigate('/learning?video=introduction', {
        state: noticeMessage ? { learningNotice: noticeMessage } : null,
      })
    }
  }

  return (
    <div className="workspace-landing">
      <header className="workspace-heading flex flex-col gap-2 pt-0.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="sb-page-title text-slate-900">Help &amp; support</h1>
          <p className="sb-page-description text-ink-500">Guidance and introductions for your SimpleBIZ workspace.</p>
        </div>
      </header>

      <section className="mt-5 max-w-4xl rounded-2xl border border-brand-200 bg-white p-5 shadow-panel sm:p-7" aria-labelledby="help-introduction-title">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-600">
              <Rocket aria-hidden="true" size={25} strokeWidth={1.8} />
            </span>
            <div>
              <h2 className="text-base font-semibold text-ink-900" id="help-introduction-title">SimpleBIZ introduction</h2>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-ink-500">
                Discover how SimpleBIZ can simplify your business in just 60 seconds.
              </p>
            </div>
          </div>
          <button
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-brand-600 px-5 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200"
            onClick={() => {
              setDoNotShowAgain(isWelcomeIntroductionSuppressed(profileKey))
              setIsDialogOpen(true)
            }}
            ref={watchButton}
            type="button"
          >
            Watch Introduction
          </button>
        </div>
      </section>

      {isDialogOpen && (
        <WelcomeIntroductionDialog
          canSavePreference={Boolean(profileKey)}
          initialDoNotShowAgain={doNotShowAgain}
          onAction={handleIntroductionAction}
          returnFocusRef={watchButton}
        />
      )}
      {notice && (
        <div className="welcome-introduction-notice" role="status" aria-live="polite">
          <p>{notice}</p>
          <button aria-label="Dismiss introduction message" onClick={() => setNotice('')} type="button">Dismiss</button>
        </div>
      )}
    </div>
  )
}
