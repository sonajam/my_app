// Shown when a message link has expired or the slug does not exist
// Both cases render this page to avoid leaking whether a slug ever existed
export default function Expired() {
  return (
    <div>
      <h1>Link Expired</h1>
      <p>This link has expired or does not exist.</p>
      <a href="/login">Go to Login</a>
    </div>
  )
}
