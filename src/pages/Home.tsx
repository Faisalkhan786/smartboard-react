import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CLASSES } from '../content/classes'
import { SUBJECTS } from '../content/subjects'
import { chaptersInClass } from '../content/chapters'
import { topicsInChapter } from '../content/topics'
import { getChapterProgress } from '../content/progress'
import Icon from '../components/icons/Icon'
import AppBar from '../components/AppBar'
import './home.css'

const CLASS_KEY = 'smartboard:class'
const SUBJECT_KEY = 'smartboard:subject'

interface NavOption {
  id: string
  title: string
}

interface NavDropdownProps {
  label: string
  options: NavOption[]
  selectedId: string | null
  placeholder: string
  disabled?: boolean
  open: boolean
  onToggle: () => void
  onSelect: (id: string) => void
}

function NavDropdown({
  label,
  options,
  selectedId,
  placeholder,
  disabled = false,
  open,
  onToggle,
  onSelect,
}: NavDropdownProps) {
  const selected = options.find((o) => o.id === selectedId)
  return (
    <div className={`nav-dd${open ? ' open' : ''}`}>
        <button
          type="button"
          className={`nav-pill${disabled ? ' locked' : ''}`}
          aria-haspopup="listbox"
          aria-expanded={open}
          disabled={disabled}
          onClick={() => {
            if (!disabled) onToggle()
          }}
        >
          {label && <span className="nav-pill-lab">{label}</span>}
          <span className="nav-pill-val">{selected ? selected.title : placeholder}</span>
          <svg
            className="nav-pill-caret"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.4}
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        <div className="nav-dd-menu" role="listbox">
          {options.map((o) => (
            <button
              key={o.id}
              type="button"
              role="option"
              aria-selected={o.id === selectedId}
              className={o.id === selectedId ? 'sel' : ''}
              onClick={() => onSelect(o.id)}
            >
              <span>{o.title}</span>
              {o.id === selectedId && (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6}>
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>
  )
}

export default function Home({ student = false }: { student?: boolean }) {
  const chapterBase = student ? '/learn/chapter' : '/chapter'
  const [activeClass, setActiveClass] = useState<string | null>(
    () => localStorage.getItem(CLASS_KEY),
  )
  const [activeSubject, setActiveSubject] = useState<string | null>(
    () => localStorage.getItem(SUBJECT_KEY),
  )
  const [openDD, setOpenDD] = useState<'class' | 'subject' | null>(null)

  useEffect(() => {
    if (!openDD) return
    const onDown = (e: MouseEvent) => {
      const target = e.target as Element | null
      if (!target || !target.closest('.nav-dd')) setOpenDD(null)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [openDD])

  const selectClass = (id: string) => {
    setActiveClass(id)
    localStorage.setItem(CLASS_KEY, id)
    setOpenDD(null)
  }

  const selectSubject = (id: string) => {
    setActiveSubject(id)
    localStorage.setItem(SUBJECT_KEY, id)
    setOpenDD(null)
  }

  const selectedClass = CLASSES.find((c) => c.id === activeClass) ?? null
  const selectedSubject = SUBJECTS.find((s) => s.id === activeSubject) ?? null
  const ready = Boolean(selectedClass && selectedSubject)
  const chapters = ready ? chaptersInClass(selectedClass!.id, selectedSubject!.id) : []
  const chaptersWithTopics = chapters.map((ch, i) => ({
    ch,
    no: String(i + 1).padStart(2, '0'),
    topics: topicsInChapter(ch.id),
  }))
  const liveChapters = chaptersWithTopics.filter((c) => c.topics.length > 0)
  const soonChapters = chaptersWithTopics.filter((c) => c.topics.length === 0)

  return (
    <>
      {/* ===== Shared full-width header: logo → home + Class ▾ → Subject ▾ ===== */}
      <AppBar>
        <Link to="/" className="appbar-logo" data-tip="Home" aria-label="Smartboard Studio — Home">
          <span className="mk"><Icon name="bolt" size={16} /></span>
          <span className="appbar-logo-name">{student ? 'Smartboard' : 'Smartboard Studio'}</span>
        </Link>
        <div className="appbar-divider" />

        <NavDropdown
          label=""
          options={CLASSES}
          selectedId={activeClass}
          placeholder="Class…"
          open={openDD === 'class'}
          onToggle={() => setOpenDD((v) => (v === 'class' ? null : 'class'))}
          onSelect={selectClass}
        />

        <NavDropdown
          label="Subject"
          options={SUBJECTS}
          selectedId={activeSubject}
          placeholder={selectedClass ? 'Select…' : 'Pick a class first'}
          disabled={!selectedClass}
          open={openDD === 'subject'}
          onToggle={() => setOpenDD((v) => (v === 'subject' ? null : 'subject'))}
          onSelect={selectSubject}
        />
      </AppBar>

      {/* ===== Dashboard ===== */}
      <div className="home">
        <div className={`home-dash${!ready ? ' is-empty' : ''}`}>
          {!ready ? (
            <div className="home-empty">
              <div className="home-empty-card">
                <div className="home-empty-icon">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7" rx="1.6" />
                    <rect x="14" y="3" width="7" height="7" rx="1.6" />
                    <rect x="3" y="14" width="7" height="7" rx="1.6" />
                    <rect x="14" y="14" width="7" height="7" rx="1.6" />
                  </svg>
                </div>

                <div className="home-empty-steps">
                  <span className={`hes${selectedClass ? ' done' : ' active'}`}>
                    <i>1</i> Class
                  </span>
                  <svg className="hes-arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                  <span className={`hes${selectedClass ? ' active' : ''}`}>
                    <i>2</i> Subject
                  </span>
                </div>

                <h2 className="home-empty-title">
                  {selectedClass ? 'Now pick a subject' : 'Pick a class to begin'}
                </h2>
                <p className="home-empty-sub">
                  {selectedClass
                    ? 'Choose a subject from the dropdown in the header to see its chapters and decks.'
                    : 'Use the Class dropdown in the header above, then pick a subject to start building.'}
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="dash-head">
                <nav className="dash-crumb" aria-label="Breadcrumb">
                  <Link to="/" className="crumb-back" aria-label="Back to home">
                    <span className="crumb-chev" aria-hidden="true">‹</span> Back
                  </Link>
                  <span className="crumb-sep crumb-dot">·</span>
                  <Link to="/" className="crumb-home">Home</Link>
                  <span className="crumb-sep">/</span>
                  <span className="crumb-cur">{selectedClass!.title}</span>
                  <span className="crumb-sep">/</span>
                  <span className="crumb-cur">{selectedSubject!.title}</span>
                </nav>
                <h1 className="dash-title">Pick a chapter</h1>
                <p className="dash-lead">{student ? 'Choose a chapter to start learning.' : 'Choose a chapter to see its topics and decks.'}</p>
              </div>

              {chapters.length === 0 ? (
                <div className="empty-note">
                  No {selectedSubject!.title} chapters in this class yet — coming soon.
                </div>
              ) : (
                <>
                  {liveChapters.length > 0 && (
                    <div className="dash-live">
                      {liveChapters.map(({ ch, no, topics }) => {
                        const prog = getChapterProgress(topics.map((t) => t.id))
                        const status =
                          prog.percent === 100
                            ? 'Complete'
                            : prog.doneTopics > 0
                              ? 'In progress'
                              : 'Ready'
                        return (
                          <Link key={ch.id} to={`${chapterBase}/${ch.id}`} className="dchap live">
                            <div className="dchap-top">
                              <span className="dchap-no">{no}</span>
                              <span className="dchap-ico"><Icon name={ch.icon} size={20} /></span>
                              <span className="dchap-status">{status}</span>
                            </div>
                            <h3>{ch.title}</h3>
                            <div className="dchap-sub">{ch.subtitle}</div>
                            <div className="dchap-foot">
                              <div className="dbar"><i style={{ width: `${prog.percent}%` }} /></div>
                              <div className="dfl">
                                <span className="on">{topics.length} topics</span>
                                <span>{prog.doneTopics}/{prog.totalTopics} done</span>
                              </div>
                            </div>
                          </Link>
                        )
                      })}
                    </div>
                  )}

                  {soonChapters.length > 0 && (
                    <div className="dash-soon-wrap">
                      <div className="dash-soon-head">Coming soon</div>
                      <div className="dash-soon">
                        {soonChapters.map(({ ch }) => (
                          <div key={ch.id} className="dchap-mini">
                            <span className="dchap-mini-ico"><Icon name={ch.icon} size={16} /></span>
                            <div className="dchap-mini-body">
                              <h4>{ch.title}</h4>
                              <div className="dchap-mini-sub">{ch.subtitle}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>

        <div className="home-footnote">
          9:16 &amp; 16:9 decks · pen-tab annotation · 1080×1920 PNG export
        </div>
      </div>
    </>
  )
}
