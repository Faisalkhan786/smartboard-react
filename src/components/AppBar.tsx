import type { ReactNode } from 'react'
import SaveImagesIndicator from './SaveImagesIndicator'
import './AppBar.css'

/**
 * Shared full-width top bar (chrome) for the app pages (studio, chapter).
 * The brand logo doubles as Home (→ landing); page controls fill the rest.
 * Background & border span edge to edge; content stays within a centred width.
 */
export default function AppBar({ children }: { children: ReactNode }) {
  return (
    <header className="appbar">
      <div className="appbar-inner">
        {children}
        <div className="appbar-spacer" />
        <SaveImagesIndicator />
      </div>
    </header>
  )
}
