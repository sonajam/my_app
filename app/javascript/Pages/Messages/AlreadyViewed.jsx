// Shown when a message has already been viewed and deleted
// Messages are one-time only — once viewed they are permanently removed
export default function AlreadyViewed() {
  return (
    <div>
      <h1>Already Viewed</h1>
      <p>This message has already been viewed and was deleted for security.</p>
      <a href="/login">Go to Login</a>
    </div>
  )
}
