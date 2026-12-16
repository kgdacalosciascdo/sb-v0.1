import { useEffect, useRef, useState, type RefObject } from 'react'
import { Rocket } from 'lucide-react'
import './welcome-introduction-dialog.css'

export type WelcomeIntroductionAction = 'later' | 'watch'

type WelcomeIntroductionDialogProps = {
  canSavePreference: boolean
  initialDoNotShowAgain?: boolean
  onAction: (action: WelcomeIntroductionAction, doNotShowAgain: boolean) => void
  returnFocusRef?: RefObject<HTMLElement | null>
}

export function WelcomeIntroductionDialog({
  canSavePreference,
  initialDoNotShowAgain = false,
  onAction,
  returnFocusRef,
}: WelcomeIntroductionDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeTimer = useRef<number | null>(null)
  const focusFrame = useRef<number | null>(null)
  const isClosing = useRef(false)
  const [doNotShowAgain, setDoNotShowAgain] = useState(initialDoNotShowAgain)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    if (focusFrame.current !== null) window.cancelAnimationFrame(focusFrame.current)

    const dialog = dialogRef.current
    const focusedBeforeOpen = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null
    const focusTargetOnClose = returnFocusRef?.current
    const previousBodyOverflow = document.body.style.overflow

    if (dialog && !dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'

    return () => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current)
      if (dialog?.open) dialog.close()
      document.body.style.overflow = previousBodyOverflow

      const focusTarget = focusTargetOnClose?.isConnected
        ? focusTargetOnClose
        : focusedBeforeOpen

      if (focusTarget?.isConnected) {
        focusFrame.current = window.requestAnimationFrame(() => {
          if (focusTarget.isConnected) focusTarget.focus({ preventScroll: true })
          focusFrame.current = null
        })
      }
    }
  }, [returnFocusRef])

  function closeWith(action: WelcomeIntroductionAction) {
    if (isClosing.current) return
    isClosing.current = true
    setIsExiting(true)
    const exitDuration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 200
    closeTimer.current = window.setTimeout(() => {
      const dialog = dialogRef.current
      if (dialog?.open) dialog.close()
      onAction(action, doNotShowAgain)
    }, exitDuration)
  }

  return (
    <dialog
      aria-describedby="welcome-introduction-description"
      aria-labelledby="welcome-introduction-title"
      aria-modal="true"
      className={`welcome-introduction-dialog${isExiting ? ' welcome-introduction-dialog--exiting' : ''}`}
      onCancel={(event) => {
        event.preventDefault()
        closeWith('later')
      }}
      ref={dialogRef}
    >
      <div className="welcome-introduction-dialog__content">
        <div className="welcome-introduction-dialog__heading">
          <Rocket aria-hidden="true" className="welcome-introduction-dialog__rocket" size={46} strokeWidth={1.8} />
          <h2 id="welcome-introduction-title">Welcome to SimpleBIZ!</h2>
          <p id="welcome-introduction-description">
            Discover how SimpleBIZ can simplify your business in just 60 seconds.
          </p>
        </div>

        <div className="welcome-introduction-dialog__footer">
          <div className="welcome-introduction-dialog__preference">
            <label>
              <input
                autoFocus
                checked={doNotShowAgain}
                disabled={isExiting}
                onChange={(event) => setDoNotShowAgain(event.target.checked)}
                type="checkbox"
              />
              <span>Do not show this again</span>
            </label>
            {doNotShowAgain && (
              <p role="status">
                {canSavePreference
                  ? 'This uses the entered sign-in identifier on this browser; preview auth does not verify account ownership.'
                  : 'This accountless preview has no stable account ID, so this preference cannot be saved.'}
              </p>
            )}
          </div>

          <div className="welcome-introduction-dialog__actions">
            <button disabled={isExiting} onClick={() => closeWith('later')} type="button">
              Watch Later
            </button>
            <button className="welcome-introduction-dialog__primary" disabled={isExiting} onClick={() => closeWith('watch')} type="button">
              Watch Introduction
            </button>
          </div>
        </div>
      </div>
    </dialog>
  )
}
