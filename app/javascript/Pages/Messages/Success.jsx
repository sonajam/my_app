import { useEffect, useState } from 'react'

// Shown after a message is successfully created
// Retrieves the encryption key from sessionStorage and appends it to the shareable URL as a fragment
// The fragment is never sent to the server, only the recipient's browser sees it
export default function Success({ url, expires_at }) {
  const [fullUrl, setFullUrl] = useState('')
  const [copied, setCopied] = useState(false)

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
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-xl">
        <div className="text-center mb-6">
          <div className="text-4xl mb-3">🔐</div>
          <h1 className="text-2xl font-bold text-gray-800">Secure Link Created!</h1>
          <p className="text-sm text-gray-500 mt-2">
            This link can only be viewed <strong>once</strong> and expires on{' '}
            {new Date(expires_at).toLocaleString()}.
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 flex items-center gap-2 mb-4">
          <input
            type="text"
            value={fullUrl}
            readOnly
            className="flex-1 bg-transparent text-sm text-gray-700 outline-none truncate"
          />
          <button
            onClick={copyLink}
            className="shrink-0 bg-blue-600 text-white text-sm px-4 py-1.5 rounded-lg hover:bg-blue-700 transition"
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 text-sm p-3 rounded-lg mb-6">
          ⚠️ Once this page is closed, the link cannot be retrieved. Copy it before leaving.
        </div>

        <a href="/dashboard" className="text-sm text-gray-500 hover:text-gray-700 transition">
          ← Back to Dashboard
        </a>
      </div>
    </div>
  )
}
