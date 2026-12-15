import { useState } from 'react'
import { CheckCircle2, ChevronRight, Circle, Rocket } from 'lucide-react'

interface StepItem {
  id: string
  label: string
  completed: boolean
}

const INITIAL_STEPS: StepItem[] = [
  { id: 'company', label: 'Set up your business', completed: true },
  { id: 'cash-accounts', label: 'Set up cash accounts', completed: true },
  { id: 'customers', label: 'Add customers', completed: false },
  { id: 'suppliers', label: 'Add suppliers', completed: false },
  { id: 'products', label: 'Add items and services', completed: false },
  { id: 'opening-balances', label: 'Enter opening balances', completed: false },
  { id: 'roles', label: 'Set up users and roles', completed: false },
]

export function GettingStartedCard() {
  const [steps, setSteps] = useState<StepItem[]>(INITIAL_STEPS)

  const toggleStep = (id: string) => {
    setSteps((prev) =>
      prev.map((step) =>
        step.id === id ? { ...step, completed: !step.completed } : step
      )
    )
  }

  const completedCount = steps.filter((s) => s.completed).length

  return (
    <div id="getting-started" className="flex min-w-0 flex-col gap-2 rounded-xl border-2 border-[#3fa9f5] bg-[#d9f0f8] p-3 shadow-none scroll-mt-20">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Rocket aria-hidden="true" className="size-6 text-sky-500" />
        <h2 className="text-[16px] font-semibold text-[#211760]">Getting Started</h2>
      </div>

      {/* Compact setup checklist */}
      <ul className="flex flex-col gap-0.5" role="list">
        {steps.map((step) => (
          <li key={step.id}>
            <button
              type="button"
              aria-pressed={step.completed}
              onClick={() => toggleStep(step.id)}
              className="group flex min-h-8 w-full items-center justify-between gap-1 rounded-lg py-0.5 text-left transition hover:bg-emerald-200/50"
            >
              <div className="flex items-center gap-1.5">
                {step.completed ? (
                  <CheckCircle2
                    aria-hidden="true"
                    className="size-[18px] shrink-0 text-[#211760]"
                    strokeWidth={2.2}
                  />
                ) : (
                  <Circle
                    aria-hidden="true"
                    className="size-[18px] shrink-0 text-[#38bdf8]"
                    strokeWidth={1.8}
                  />
                )}
                <span
                  className={`text-[13px] leading-tight ${step.completed
                    ? 'font-medium text-slate-900'
                    : 'font-normal text-slate-800'
                    }`}
                >
                  {step.label}
                </span>
              </div>
              <ChevronRight
                aria-hidden="true"
                className="size-[14px] text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-800"
              />
            </button>
          </li>
        ))}
      </ul>

      {/* Counter Footer */}
      <div className="pt-1 text-center text-[12px] font-normal leading-tight text-slate-700">
        {completedCount} of {steps.length} steps completed
      </div>
    </div>
  )
}
