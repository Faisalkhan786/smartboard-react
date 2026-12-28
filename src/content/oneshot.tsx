import type { ReactNode } from 'react'
import { CHAPTERS } from './chapters'
import { TOPICS_META } from './topics/meta'
import { loadTopic } from './topics'
import { DividerSlide } from '../components/slide/templates'
import { imgKey } from '../components/smartboard/imageStore'
import { staticKey } from '../components/smartboard/deckStore'

export interface OneShotSlide {
  key: string
  navTitle: string
  imageSlot?: 'diagram' | 'top' | 'full'
  /**
   * Image key to use for this slide's centre image. Topic-sourced slides point
   * at the TOPIC's own key (`topicId:s<i>`) so an image uploaded here shows in
   * the topic deck too (and vice versa). Divider slides leave this undefined and
   * fall back to the one-shot deck key.
   */
  imageKey?: string
  render: () => ReactNode
}

export interface OneShotDeck {
  id: string
  chapterId: string
  title: string
  slides: OneShotSlide[]
}

/** Per-topic "— Practice Time —" markers are for the short-form flow; skip them in the one-shot. */
const isPractice = (navTitle: string) => /practice/i.test(navTitle)

/**
 * Compose a whole chapter into ONE deck by REUSING each topic's slides (single
 * source of truth — no duplication):
 *   intro card → (section divider + that topic's slides) × N → recap card.
 */
export async function loadOneShot(chapterId: string): Promise<OneShotDeck | null> {
  const chapter = CHAPTERS.find((c) => c.id === chapterId)
  if (!chapter) return null
  const metas = TOPICS_META.filter((t) => t.chapterId === chapterId)
  if (metas.length === 0) return null

  const slides: OneShotSlide[] = []

  // ---- Chapter intro ----
  slides.push({
    key: 'os-intro',
    navTitle: 'Intro',
    imageSlot: 'full',
    render: () => (
      <DividerSlide
        kind="intro"
        kicker={chapter.kicker}
        title={chapter.title}
        subtitle={`${chapter.subtitle} · ${metas.length} topics`}
        items={metas.map((m) => m.title)}
      />
    ),
  })

  // ---- Each topic: a section divider, then the topic's own slides ----
  for (let ti = 0; ti < metas.length; ti++) {
    const m = metas[ti]
    const no = String(ti + 1).padStart(2, '0')
    slides.push({
      key: `os-sec-${m.id}`,
      navTitle: `${no} · ${m.title}`,
      render: () => (
        <DividerSlide
          kind="section"
          kicker={`Section ${no}`}
          number={no}
          title={m.title}
          subtitle={m.tagline}
          formula={m.formula}
        />
      ),
    })
    const topic = await loadTopic(m.id)
    if (!topic) continue
    topic.slides.forEach((sd, i) => {
      if (isPractice(sd.navTitle)) return
      slides.push({
        key: `os-${m.id}-${i}`,
        navTitle: sd.navTitle,
        imageSlot: sd.imageSlot,
        // share the centre image with the topic deck (same key)
        imageKey: imgKey(m.id, staticKey(i)),
        render: sd.render,
      })
    })
  }

  // ---- Recap ----
  slides.push({
    key: 'os-recap',
    navTitle: 'Recap',
    render: () => (
      <DividerSlide
        kind="recap"
        kicker="Recap"
        title="Key Formulas"
        items={metas.filter((m) => m.formula).map((m) => `${m.title} — ${m.formula}`)}
      />
    ),
  })

  return {
    id: `${chapterId}-oneshot`,
    chapterId,
    title: `${chapter.title} — One Shot`,
    slides,
  }
}
