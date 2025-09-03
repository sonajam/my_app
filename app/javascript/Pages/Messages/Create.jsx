import { useState } from 'react'
import { router } from '@inertiajs/react'
import { encryptMessage } from '../../utils/crypto'

// Message creation form
// Encrypts the message client-side before sending to the server
// The server only ever receives the encrypted portion, never the plaintext
export default function Create({ errors = [] }) {
  const [message, setMessage] = useState('')
  // Prevents double submission while encryption is in progress
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Encrypt message in the browser using AES-GCM
      // Returns the encrypted portion and the key as a URL-safe Base64 string
      const { encryptedData, key } = await encryptMessage(message)

      // Temporarily store the key in sessionStorage so the Success page can
      // append it to the URL fragment
      // It is never sent to the server
      sessionStorage.setItem('messageKey', key)

      // Only the encrypted portion and metadata are sent to the server
      // The key stays in sessionStorage until the Success page picks it up
      router.post('/messages', {
        message: {
          encrypted_content: encryptedData,
          encryption_metadata: { algorithm: 'AES-GCM', key_length: 256 }
        }
      })
    } catch (err) {
      // If encryption fails, log the error and re-enable the form
      console.error('Encryption failed:', err)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-xl">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">New Secure Message</h1>
        <p className="text-sm text-gray-500 mb-6">
          Your message is encrypted before leaving your browser. The server never sees the plaintext.
        </p>

        {errors.length > 0 && (
          <ul className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4 space-y-1">
            {errors.map((error, i) => <li key={i}>{error}</li>)}
          </ul>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your secret message..."
            rows={8}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-gray-700"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Encrypting...' : 'Create Secure Link'}
          </button>
        </form>

        <div className="mt-6">
          <a href="/dashboard" className="text-sm text-gray-500 hover:text-gray-700 transition">
            ← Back to Dashboard
          </a>
        </div>
      </div>
    </div>
  )
}
