import {
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react'

export interface TabDefinition {
  id: string
  label: string
  content: ReactNode
}

export interface TabsProps {
  tabs: TabDefinition[]
  initialTabId?: string
  ariaLabel?: string
  className?: string
}

export function Tabs({
  tabs,
  initialTabId,
  ariaLabel = 'Content tabs',
  className = '',
}: TabsProps): ReactElement | null {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const defaultTabId = initialTabId ?? tabs[0]?.id ?? ''
  const [activeTabId, setActiveTabId] = useState<string>(defaultTabId)

  if (tabs.length === 0) {
    return null
  }

  const currentActiveTabId = tabs.some((tab) => tab.id === activeTabId)
    ? activeTabId
    : tabs[0].id

  const focusTab = (index: number): void => {
    const safeIndex = (index + tabs.length) % tabs.length
    const nextTab = tabRefs.current[safeIndex]

    if (nextTab) {
      nextTab.focus()
      setActiveTabId(tabs[safeIndex].id)
    }
  }

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ): void => {
    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault()
        focusTab(index + 1)
        break
      case 'ArrowLeft':
        event.preventDefault()
        focusTab(index - 1)
        break
      case 'Home':
        event.preventDefault()
        focusTab(0)
        break
      case 'End':
        event.preventDefault()
        focusTab(tabs.length - 1)
        break
      case 'Enter':
      case ' ':
      case 'Spacebar':
        event.preventDefault()
        setActiveTabId(tabs[index].id)
        break
      default:
        break
    }
  }

  return (
    <div className={`tabs-demo ${className}`.trim()}>
      <div role="tablist" aria-label={ariaLabel} className="tabs-list">
        {tabs.map((tab, index) => {
          const isSelected = currentActiveTabId === tab.id
          const tabId = `${tab.id}-tab`
          const panelId = `${tab.id}-panel`

          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={panelId}
              tabIndex={isSelected ? 0 : -1}
              className={isSelected ? 'tab is-active' : 'tab'}
              onClick={() => setActiveTabId(tab.id)}
              onFocus={() => setActiveTabId(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {tabs.map((tab) => {
        const isSelected = currentActiveTabId === tab.id
        const tabId = `${tab.id}-tab`
        const panelId = `${tab.id}-panel`

        return (
          <section
            key={tab.id}
            id={panelId}
            role="tabpanel"
            aria-labelledby={tabId}
            hidden={!isSelected}
            className="tab-panel"
          >
            {tab.content}
          </section>
        )
      })}
    </div>
  )
}
