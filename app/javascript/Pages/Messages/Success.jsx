import { useEffect, useState } from 'react'

// Shown after a message is successfully created
// Retrieves the encryption key from sessionStorage and appends it to the shareable URL as a fragment
// The fragment is never sent to the server, only the recipient's browser sees it
export default function Success({ url, expires_at }) {
  const [fullUrl, setFullUrl] = useState('')

  // Runs once after the component mounts
  useEffect(() => {
    // Pull the key out of sessionStorage and immediately remove it
    const key = sessionStorage.getItem('messageKey')
    sessionStorage.removeItem('messageKey')

    // Construct the full shareable link with the key in the fragment
    setFullUrl(`${url}#${key}`)
  }, [url])

  const copyLink = () => {
    navigator.clipboard.writeText(fullUrl)
    alert('Link copied to clipboard!')
  }

  return (
    <div>
      <h1>Secure Link Created!</h1>

      <p>Share this link with your recipient. It can only be viewed once and expires at {new Date(expires_at).toLocaleString()}.</p>

      <input type="text" value={fullUrl} readOnly />
      <button onClick={copyLink}>Copy Link</button>

      <a href="/dashboard">Back to Dashboard</a>
    </div>
  )
}
