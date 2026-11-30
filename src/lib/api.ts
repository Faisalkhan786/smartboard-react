// Backend (smartboard-server) se baat karne ka ek jagah helper.
// URL .env ke VITE_API_URL se aata hai (default local).

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export { API_URL }

/** Image/GIF ko backend pe bhejo → S3 pe upload hoke public URL wapas aata hai. */
export async function uploadImage(file: File): Promise<string> {
  const form = new FormData()
  form.append('file', file)
  const res = await fetch(`${API_URL}/upload`, { method: 'POST', body: form })
  if (!res.ok) {
    const msg = await res.text().catch(() => '')
    throw new Error(`Upload failed (${res.status}) ${msg}`)
  }
  const data = (await res.json()) as { url: string; key: string }
  return data.url
}

/** Ek cloud URL me se S3 object key nikaalo (sirf hamari uploads/ wali). */
function keyFromUrl(url: string): string | null {
  const m = /\/(uploads\/[^?#]+)/.exec(url)
  return m ? m[1] : null
}

/**
 * Replace/remove hone par purani S3 image hatao (orphan cleanup).
 * data:/decks/ wali src ho to kuch nahi karta. Best-effort — fail ho to chup.
 */
export async function deleteImage(urlOrSrc: string): Promise<void> {
  const key = keyFromUrl(urlOrSrc)
  if (!key) return
  try {
    await fetch(`${API_URL}/upload?key=${encodeURIComponent(key)}`, { method: 'DELETE' })
  } catch {
    /* best-effort: cleanup fail hona upload ko nahi rokta */
  }
}

/** S3 se content.json read (slide data). File na ho to { slides: [] } milta hai. */
export async function getContent<T = unknown>(): Promise<T> {
  const res = await fetch(`${API_URL}/content`)
  if (!res.ok) throw new Error(`Content load failed (${res.status})`)
  return (await res.json()) as T
}

/** content.json ko S3 pe save/update. */
export async function putContent(data: unknown): Promise<void> {
  const res = await fetch(`${API_URL}/content`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(`Content save failed (${res.status})`)
}
