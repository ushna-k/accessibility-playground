import {
  useCallback,
  useEffect,
  useId,
  useRef,
  type ReactElement,
  type ReactNode,
  type RefObject,
} from 'react'

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
  initialFocusRef?: RefObject<HTMLElement | null>
  closeButtonLabel?: string
}

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  initialFocusRef,
  closeButtonLabel = 'Close dialog',
}: ModalProps): ReactElement | null {
  const modalRef = useRef<HTMLDivElement | null>(null)
  const titleId = useId()
  const previousFocusRef = useRef<HTMLElement | null>(null)

  const getFocusableElements = useCallback((): HTMLElement[] => {
    if (!modalRef.current) {
      return []
    }

    const selector = [
      'a[href]',
      'button:not([disabled])',
      'textarea:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(',')

    return Array.from(modalRef.current.querySelectorAll<HTMLElement>(selector)).filter(
      (element) => {
        const tabIndex = Number(element.getAttribute('tabindex'))
        if (element.getAttribute('disabled') !== null) {
          return false
        }

        if (element.getAttribute('aria-hidden') === 'true') {
          return false
        }

        return Number.isNaN(tabIndex) || tabIndex >= 0
      },
    )
  }, [])

  useEffect(() => {
    if (!isOpen) {
      return undefined
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const focusTarget =
      initialFocusRef?.current ?? getFocusableElements()[0] ?? modalRef.current

    if (focusTarget) {
      focusTarget.focus()
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !modalRef.current) {
        return
      }

      const focusableElements = getFocusableElements()

      if (focusableElements.length === 0) {
        event.preventDefault()
        modalRef.current.focus()
        return
      }

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      const activeElement = document.activeElement as HTMLElement | null

      if (event.shiftKey) {
        if (
          activeElement === firstElement ||
          activeElement === modalRef.current ||
          !modalRef.current.contains(activeElement)
        ) {
          event.preventDefault()
          lastElement.focus()
        }
        return
      }

      if (
        activeElement === lastElement ||
        activeElement === modalRef.current ||
        !modalRef.current.contains(activeElement)
      ) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow

      if (previousFocusRef.current) {
        previousFocusRef.current.focus()
      }
    }
  }, [getFocusableElements, initialFocusRef, isOpen, onClose])

  if (!isOpen) {
    return null
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        ref={modalRef}
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(event): void => {
          event.stopPropagation()
        }}
      >
        <div className="modal-header">
          <h2 id={titleId}>{title}</h2>
          <button
            type="button"
            className="modal-close-button"
            aria-label={closeButtonLabel}
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="modal-body">{children}</div>
      </div>
    </div>
  )
}
