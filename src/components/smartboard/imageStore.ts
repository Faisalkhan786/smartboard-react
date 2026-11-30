export interface SlideImage {
  src: string
  leftPct: number
  topPct: number
  widthPct: number
  heightPct?: number
  ratioLocked?: boolean
  cropped?: boolean
  cropX?: number
  cropY?: number
  cropZoom?: number
  /** slot-image fit: 'cover' fills the box (crop), 'contain' shows the whole image */
  fit?: 'cover' | 'contain'
  /** tombstone: a committed image that was deleted, pending save-to-repo */
  deleted?: boolean
}

type Store = Record<string, SlideImage>
const KEY = 'smartboard:images:v1'
const DB_NAME = 'smartboard-media'
const DB_VERSION = 1
const STORE_NAME = 'images'

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => request.result.createObjectStore(STORE_NAME)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

function readDb(db: IDBDatabase): Promise<Store | undefined> {
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(KEY)
    request.onsuccess = () => resolve(request.result as Store | undefined)
    request.onerror = () => reject(request.error)
  })
}

function writeDb(db: IDBDatabase, images: Store): Promise<void> {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite')
    transaction.objectStore(STORE_NAME).put(images, KEY)
    transaction.oncomplete = () => resolve()
    transaction.onerror = () => reject(transaction.error)
    transaction.onabort = () => reject(transaction.error)
  })
}

export const loadImages = async (): Promise<Store> => {
  let legacy: Store = {}
  try {
    legacy = migrateKeys(JSON.parse(localStorage.getItem(KEY) || '{}'))
  } catch {
    legacy = {}
  }
  try {
    const db = await openDb()
    const stored = await readDb(db)
    if (stored) {
      localStorage.removeItem(KEY)
      return stored
    }
    if (Object.keys(legacy).length) await writeDb(db, legacy)
    // Remove the old quota-limited copy only after IndexedDB has it safely.
    localStorage.removeItem(KEY)
    return legacy
  } catch {
    return legacy
  }
}

/**
 * Images used to be keyed by numeric slide index ("pulley:0"); they are now
 * keyed by the stable slide key ("pulley:s0"). Remap any legacy keys once so
 * previously uploaded images survive the switch.
 */
function migrateKeys(store: Store): Store {
  const out: Store = {}
  for (const [k, v] of Object.entries(store)) {
    const m = /^([^:]+):(\d+)$/.exec(k)
    if (m) {
      const migrated = `${m[1]}:s${m[2]}`
      if (!(migrated in store)) {
        out[migrated] = v
        continue
      }
    }
    out[k] = v
  }
  return out
}

/** Fired after any write so the "unsaved images" indicators can re-check. */
export const IMAGES_CHANGED_EVENT = 'smartboard:images-changed'

export async function saveImages(images: Store): Promise<void> {
  const db = await openDb()
  await writeDb(db, images)
  window.dispatchEvent(new Event(IMAGES_CHANGED_EVENT))
}

export const imgKey = (topicId: string, slideKey: string) => `${topicId}:${slideKey}`

/** Natural pixel size of an image OR video src — for initial box sizing. */
export function mediaNaturalSize(src: string): Promise<{ w: number; h: number }> {
  const isVideo = /\.(mp4|webm|mov)(\?|#|$)/i.test(src)
  return new Promise((resolve) => {
    if (isVideo) {
      const v = document.createElement('video')
      v.onloadedmetadata = () => resolve({ w: v.videoWidth || 16, h: v.videoHeight || 9 })
      v.onerror = () => resolve({ w: 16, h: 9 })
      v.src = src
    } else {
      const img = new Image()
      img.onload = () => resolve({ w: img.width || 16, h: img.height || 9 })
      img.onerror = () => resolve({ w: 16, h: 9 })
      img.src = src
    }
  })
}

/**
 * Resize + WebP-encode a still image into a compact File for cloud upload.
 * `max` keeps it resolution-safe: big enough to stay sharp on a 16:9 fullscreen
 * board, small enough to upload fast and cost little on S3. GIFs are returned
 * untouched — a canvas re-encode captures only the first frame and kills the
 * animation, so animated files must stay raw.
 */
export function compressImageFile(file: File, max = 1920): Promise<File> {
  if (file.type === 'image/gif') return Promise.resolve(file)
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = reject
    reader.onload = (ev) => {
      const img = new Image()
      img.onload = () => {
        let w = img.width
        let h = img.height
        if (w > max || h > max) {
          const s = Math.min(max / w, max / h)
          w = Math.round(w * s)
          h = Math.round(h * s)
        }
        const c = document.createElement('canvas')
        c.width = w
        c.height = h
        c.getContext('2d')!.drawImage(img, 0, 0, w, h)
        c.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Image compress failed'))
              return
            }
            const name = file.name.replace(/\.[^.]+$/, '') + '.webp'
            resolve(new File([blob], name, { type: 'image/webp' }))
          },
          'image/webp',
          0.82,
        )
      }
      img.onerror = reject
      img.src = ev.target!.result as string
    }
    reader.readAsDataURL(file)
  })
}

/** Downscale and encode an uploaded image efficiently before storing it. */
export function fileToDataURL(file: File, max = 1400): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = reject
    // Animated formats (GIF) must stay raw: a <canvas> re-encode captures only
    // the first frame and outputs a still WebP, killing the animation. Skip the
    // downscale for these and keep the original bytes so the GIF keeps playing.
    if (file.type === 'image/gif') {
      reader.onload = (ev) => resolve(ev.target!.result as string)
      reader.readAsDataURL(file)
      return
    }
    reader.onload = (ev) => {
      const img = new Image()
      img.onload = () => {
        let w = img.width
        let h = img.height
        if (w > max || h > max) {
          const s = Math.min(max / w, max / h)
          w = Math.round(w * s)
          h = Math.round(h * s)
        }
        const c = document.createElement('canvas')
        c.width = w
        c.height = h
        c.getContext('2d')!.drawImage(img, 0, 0, w, h)
        // WebP keeps photographic images compact while retaining transparency.
        const webp = c.toDataURL('image/webp', 0.84)
        resolve(webp.startsWith('data:image/webp') ? webp : c.toDataURL('image/png'))
      }
      img.onerror = reject
      img.src = ev.target!.result as string
    }
    reader.readAsDataURL(file)
  })
}
