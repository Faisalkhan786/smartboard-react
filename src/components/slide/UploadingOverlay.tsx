/** Spinner that fills its parent image box while a cloud upload is in progress. */
export default function UploadingOverlay() {
  return (
    <div className="slot-uploading" role="status" aria-live="polite">
      <span className="slot-uploading-ring" aria-hidden="true" />
      <span className="slot-uploading-text">Uploading…</span>
    </div>
  )
}
