import type { ReactNode } from 'react'

interface WorkspaceMetricProps {
  label: string
  value: ReactNode
  width: number
  dotColor: string
  barColor: string
  delay: number
}

export function WorkspaceMetric({ label, value, width, dotColor, barColor, delay }: WorkspaceMetricProps) {
  return (
    <div className="workspace-metric">
      <div className="workspace-metric-label">
        <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${dotColor}`} />
        <span>{label}</span>
      </div>
      <div className="workspace-metric-track" aria-hidden="true">
        <div className={barColor} style={{ width: `${width}%`, transitionDelay: `${delay}ms` }} />
      </div>
      <span className="workspace-metric-value">{value}</span>
    </div>
  )
}
