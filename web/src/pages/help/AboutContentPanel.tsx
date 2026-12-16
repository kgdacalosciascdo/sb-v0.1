import type { ReactNode } from 'react'

type AboutContentPanelProps = {
  children: ReactNode
  labelledBy: string
}

export function AboutContentPanel({ children, labelledBy }: AboutContentPanelProps) {
  return (
    <div
      aria-labelledby={labelledBy}
      aria-live="polite"
      className="about-section-frame"
      id="about-section-panel"
      role="tabpanel"
      tabIndex={0}
    >
      {children}
    </div>
  )
}
