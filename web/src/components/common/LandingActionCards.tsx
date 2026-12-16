import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'

export interface LandingAction {
  id: string
  title: string
  description: string
  buttonText: string
  icon?: string
  iconClassName?: string
  customIcon?: ReactNode
  route?: string
}

export function LandingActionCards({
  cards,
  gridClassName = '',
  cardClassName = '',
  iconClassName = '',
}: {
  cards: LandingAction[]
  gridClassName?: string
  cardClassName?: string
  iconClassName?: string
}) {
  const navigate = useNavigate()

  return (
    <div className={`workspace-action-grid ${gridClassName}`}>
      {cards.map(({ id, title, description, buttonText, icon, iconClassName: actionIconClassName, customIcon, route }) => (
        <article className={`workspace-action ${cardClassName}`} key={id}>
          <div className="workspace-action-art" aria-hidden="true">
            {icon ? <img src={icon} alt="" className={actionIconClassName ?? iconClassName} /> : customIcon}
          </div>
          <h2>{title}</h2>
          <p>{description}</p>
          <button
            className="workspace-action-button"
            disabled={!route}
            onClick={route ? () => navigate(route) : undefined}
            title={route ? undefined : 'Unavailable in this preview'}
            type="button"
          >
            {buttonText}
          </button>
        </article>
      ))}
    </div>
  )
}
