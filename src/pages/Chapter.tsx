import { useParams, Link } from 'react-router-dom'
import type { CSSProperties } from 'react'
import { CHAPTERS, chaptersInClass } from '../content/chapters'
import { topicsInChapter } from '../content/topics'
import { quizzesInChapter } from '../content/quizzes'
import { getChapterProgress, isTopicDone } from '../content/progress'
import { SUBJECTS } from '../content/subjects'
import { CLASSES } from '../content/classes'
import Icon from '../components/icons/Icon'
import AppBar from '../components/AppBar'
import './chapter.css'

export default function Chapter({ student = false }: { student?: boolean }) {
  const { chapterId } = useParams()
  // student routes reuse this page but link into the view-only /learn tree
  const home = student ? '/learn' : '/studio'
  const deckBase = student ? '/learn/deck' : '/deck'
  const chapter = CHAPTERS.find((c) => c.id === chapterId)
  const topics = chapterId ? topicsInChapter(chapterId) : []
  const quizzes = chapterId ? quizzesInChapter(chapterId) : []
  const progress = getChapterProgress(topics.map((t) => t.id))
  const totalSlides = topics.reduce((sum, t) => sum + t.slideCount, 0)
  // chapter number within its own class
  const idxInClass = chapter
    ? chaptersInClass(chapter.classId, chapter.subjectId).findIndex((c) => c.id === chapter.id)
    : -1
  const chapterNo = idxInClass >= 0 ? String(idxInClass + 1).padStart(2, '0') : '—'
  const subject = SUBJECTS.find((s) => s.id === chapter?.subjectId)
  const cls = CLASSES.find((c) => c.id === chapter?.classId)
  // clicking Subject/Class in the breadcrumb returns to the studio's chapter list
  const setStudioCtx = () => {
    if (chapter) {
      localStorage.setItem('smartboard:class', chapter.classId)
      localStorage.setItem('smartboard:subject', chapter.subjectId)
    }
  }

  const accentStyle = { '--chapter-accent': chapter?.accent ?? '#38bdf8' } as CSSProperties

  return (
    <div className="ch-page" style={accentStyle}>
      <AppBar>
        <nav className="appbar-crumb" aria-label="Breadcrumb">
          <Link to="/" className="appbar-logo">
            <span className="mk"><Icon name="bolt" size={16} /></span>
            <span className="appbar-logo-name">{student ? 'Smartboard' : 'Smartboard Studio'}</span>
          </Link>
          <span className="appbar-sep appbar-mid">›</span>
          <Link to={home} className="appbar-crumb-link appbar-mid">Chapters</Link>
          <span className="appbar-sep">›</span>
          <span className="appbar-cur">{chapter?.title ?? 'Chapter'}</span>
        </nav>
      </AppBar>

      <div className="ch-content">
        {/* centered hero — matches studio "Pick a chapter" */}
        <header className="ch-hero">
          <nav className="ch-hero-crumb" aria-label="Breadcrumb">
            <Link to={home} className="crumb-back" onClick={setStudioCtx} aria-label="Back to all chapters">
              <span className="crumb-chev" aria-hidden="true">‹</span> Back
            </Link>
            <span className="crumb-sep crumb-dot">·</span>
            <Link to="/" className="crumb-home">Home</Link>
            <span className="crumb-sep">/</span>
            <Link to={home} className="crumb-link" onClick={setStudioCtx}>{cls?.title ?? ''}</Link>
            <span className="crumb-sep">/</span>
            <Link to={home} className="crumb-link" onClick={setStudioCtx}>{subject?.title ?? 'Physics'}</Link>
            <span className="crumb-sep">/</span>
            <span className="crumb-cur">{chapter?.title ?? 'Chapter'}</span>
          </nav>
          <h1 className="ch-hero-title">{chapter?.title ?? 'Chapter'}</h1>
          <p className="ch-hero-sub">
            {chapter?.subtitle ?? ''}
            {topics.length > 0 ? ` · ${topics.length} topics` : ''}
          </p>
          {topics.length > 0 && (
            <div className="ch-progress">
              <div className="ch-pbar"><i style={{ width: `${progress.percent}%` }} /></div>
              <div className="ch-plab">
                <span className="on">{progress.doneTopics} of {progress.totalTopics} done</span>
                <span>{totalSlides} slides</span>
              </div>
            </div>
          )}
        </header>

        {/* topics — numbered, cohesive cyan, 2-column */}
        <div className="ch-seclabel">
          Topics{topics.length > 0 ? ` · ${topics.length}` : ''}
          <span className="ch-line" />
        </div>

        {topics.length === 0 ? (
          <div className="ch-empty">No topics in this chapter yet — coming soon.</div>
        ) : (
          <div className="ch-grid">
            {topics.map((t, i) => {
              const ready = t.slideCount > 0
              const done = ready && isTopicDone(t.id)
              const inner = (
                <>
                  <span className={`ch-st${done ? ' done' : ''}`}>
                    {done ? '✓' : String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="ch-ico"><Icon name={t.icon} size={18} /></span>
                  <div className="ch-body">
                    <div className="ch-title">{t.title}</div>
                    <div className="ch-sub">
                      <span className="ch-desc">{t.tagline}</span>
                      {t.formula && <span className="ch-formula">{t.formula}</span>}
                    </div>
                  </div>
                  <span className="ch-slides">{ready ? `${t.slideCount} slides` : 'Soon'}</span>
                </>
              )
              return ready ? (
                <Link key={t.id} to={`${deckBase}/${t.id}`} className="ch-card">{inner}</Link>
              ) : (
                <div key={t.id} className="ch-card soon">{inner}</div>
              )
            })}
          </div>
        )}

        {/* OneShot — whole chapter in one recording-ready deck (teacher only) */}
        {!student && topics.length > 0 && (
          <Link to={`/oneshot/${chapterId}`} className="ch-oneshot" aria-label={`${chapter?.title ?? 'Chapter'} — One Shot`}>
            <div className="ch-oneshot-ico">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            </div>
            <div className="ch-oneshot-body">
              <div className="ch-oneshot-title">{chapter?.title ?? 'Chapter'} — One Shot</div>
              <div className="ch-oneshot-tag">Whole chapter in one deck · recording-ready</div>
            </div>
            <span className="ch-oneshot-meta">One Shot</span>
          </Link>
        )}

        {/* practice */}
        {quizzes.length > 0 && (
          <div className="ch-practice">
            <div className="ch-seclabel">
              Practice · {quizzes.length}
              <span className="ch-line" />
            </div>
            {quizzes.map((qz) => {
              const ready = qz.count > 0
              const inner = (
                <>
                  <div className="ch-pico"><Icon name={qz.icon} size={19} /></div>
                  <div className="ch-pbody">
                    <div className="ch-ptitle">{qz.title}</div>
                    <div className="ch-ptag">{qz.tagline}</div>
                  </div>
                  <span className="ch-pmeta">{ready ? `${qz.count} questions` : 'Soon'}</span>
                </>
              )
              return ready ? (
                <Link key={qz.id} to={`/quiz/${qz.id}`} className="ch-pcard">{inner}</Link>
              ) : (
                <div key={qz.id} className="ch-pcard soon">{inner}</div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
