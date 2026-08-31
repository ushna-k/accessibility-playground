import { useId, useState, type ReactElement, type ReactNode } from 'react'

export interface DisclosureProps {
  label: string
  children: ReactNode
  defaultOpen?: boolean
  className?: string
}

export function Disclosure({
  label,
  children,
  defaultOpen = false,
  className = '',
}: DisclosureProps): ReactElement {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen)
  const contentId = useId()
  const buttonId = useId()

  return (
    <div className={`disclosure ${className}`.trim()}>
      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="disclosure-trigger"
        onClick={() => setIsOpen((currentValue) => !currentValue)}
      >
        {label}
        <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
      </button>

      <div
        id={contentId}
        className="disclosure-content"
        hidden={!isOpen}
      >
        {children}
      </div>
    </div>
  )
}
