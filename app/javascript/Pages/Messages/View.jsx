import { useEffect, useState } from 'react'
import { decryptMessage } from '../../utils/crypto'

// Shown when a recipient clicks a secure link
// Extracts the decryption key from the URL fragment and decrypts the message in the browser
// The server only ever served the encrypted portion, decryption happens entirely client-side
export default function View({ encrypted_content }) {
  const [message, setMessage] = useState(null)
  const [error, setError]     = useState(null)

  useEffect(() => {
    const decrypt = async () => {
      // Extract the key from the URL fragment, it is never sent to the server
      const key = window.location.hash.substring(1)

      if (!key) {
        setError('Decryption key is missing from the URL.')
        return
      }

      try {
        const decrypted = await decryptMessage(encrypted_content, key)
        setMessage(decrypted)

        // Remove the key from the URL bar after decryption so it isn't left in browser history
        window.history.replaceState(null, '', window.location.pathname)
      } catch (err) {
        setError('Failed to decrypt the message. The link may be invalid or corrupted.')
      }
    }

    decrypt()
  }, [encrypted_content])

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-xl text-center">
          <div className="text-4xl mb-3">❌</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Decryption Failed</h1>
          <p className="text-sm text-gray-500">{error}</p>
        </div>
      </div>
    )
  }

  if (!message) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500 text-sm animate-pulse">Decrypting...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-xl">
        <div className="text-center mb-6">
          <div className="text-4xl mb-3">🔓</div>
          <h1 className="text-2xl font-bold text-gray-800">Secure Message</h1>
          <p className="text-sm text-red-500 mt-2">
            This message has been deleted and cannot be viewed again.
          </p>
        </div>

        <pre className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-gray-700 text-sm whitespace-pre-wrap break-words">
          {message}
        </pre>
      </div>
    </div>
  )
}
