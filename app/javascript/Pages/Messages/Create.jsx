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
      // They key stays in SessionStorage until the Success page picks it up
      router.post('/messages', {
        message: {
          encrypted_content: encryptedData,
          encryption_metadata: { algorithm: 'AES-GCM', key_length: 256 }
        }
      })
    } catch (err) {
      // If encryption fails. log the error and re-enable the form
      console.error('Encryption failed:', err)
      setLoading(false)
    }
  }

  return (
    <div>
      <h1>New Secure Message</h1>
      <p>Your message will be encrypted before leaving your browser. The server never sees the plaintext.</p>

      {errors.length > 0 && (
        <ul>
          {errors.map((error, i) => <li key={i}>{error}</li>)}
        </ul>
      )}

      <form onSubmit={handleSubmit}>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your secret message..."
          rows={8}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Encrypting...' : 'Create Secure Link'}
        </button>
      </form>

      <a href="/dashboard">Back to Dashboard</a>
    </div>
  )
}
