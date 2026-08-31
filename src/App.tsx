import { useRef, useState, type FormEvent } from 'react'
import { Disclosure } from '../playground/Disclosure'
import { Modal } from '../playground/Modal'
import { Tabs, type TabDefinition } from '../playground/Tabs'
import './App.css'

const tabs: TabDefinition[] = [
  {
    id: 'overview',
    label: 'Overview',
    content: (
      <div>
        <h3>Overview</h3>
        <p>
          This tab demonstrates the first panel in a keyboard-accessible tab set.
        </p>
      </div>
    ),
  },
  {
    id: 'details',
    label: 'Details',
    content: (
      <div>
        <h3>Details</h3>
        <p>
          Use arrow keys to move between tabs and verify the roving tabindex pattern.
        </p>
      </div>
    ),
  },
  {
    id: 'settings',
    label: 'Settings',
    content: (
      <div>
        <h3>Settings</h3>
        <p>
          The active tab is the only one in the tab sequence, while the others remain
          available to assistive technology via the tabpanel relationships.
        </p>
      </div>
    ),
  },
]

function App() {
  const [isOpen, setIsOpen] = useState(false)
  const openButtonRef = useRef<HTMLButtonElement | null>(null)
  const firstFieldRef = useRef<HTMLInputElement | null>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    setIsOpen(false)
  }

  return (
    <main className="demo-page">
      <section className="demo-section">
        <h1>Accessibility Modal Demo</h1>
        <p className="demo-copy">
          Use the button below to open the dialog and test keyboard navigation.
        </p>

        <button
          ref={openButtonRef}
          type="button"
          className="open-modal-button"
          onClick={() => setIsOpen(true)}
        >
          Open Modal
        </button>

        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Profile settings"
          initialFocusRef={firstFieldRef}
        >
          <form onSubmit={handleSubmit} className="modal-form">
            <label htmlFor="name-input">Name</label>
            <input
              id="name-input"
              ref={firstFieldRef}
              type="text"
              defaultValue="Ada Lovelace"
            />

            <label htmlFor="email-input">Email</label>
            <input id="email-input" type="email" defaultValue="ada@example.com" />

            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setIsOpen(false)}
              >
                Cancel
              </button>
              <button type="submit" className="primary-button">
                Save changes
              </button>
            </div>
          </form>
        </Modal>
      </section>

      <section className="demo-section tabs-demo-section">
        <h2>Accessibility Tabs Demo</h2>
        <Tabs tabs={tabs} ariaLabel="Example tabs" />
      </section>

      <section className="demo-section disclosure-demo-section">
        <h2>Accessibility Disclosure Demo</h2>
        <Disclosure label="More details" defaultOpen={false}>
          <p>
            This content is controlled by the disclosure button and is exposed with
            aria-expanded and aria-controls.
          </p>
          <ul>
            <li>Tab moves to the next focusable control.</li>
            <li>Enter and Space activate the native button.</li>
            <li>The content is revealed and hidden without custom keyboard logic.</li>
          </ul>
        </Disclosure>
      </section>
    </main>
  )
}

export default App
