import { useEffect, useState } from 'react'
import { decryptMessage } from '../../utils/crypto'

// Shown when a recipient clicks a secure link
// Extracts the decryption key from the URL fragment and decrypts the message in the browser
// The server only ever served the encrypted portion, decryption happens entirely client-side
export default function View({ encrypted_content }) {
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    const decrypt = async () => {
      // Extract the key from the URL fragment key, this is never sent to the server
      // Extracts the key after the #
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
      <div>
        <h1>Decryption Failed</h1>
        <p>{error}</p>
      </div>
    )
  }

  if (!message) {
    return <p>Decrypting...</p>
  }

  return (
    <div>
      <h1>Your Secure Message</h1>
      <p>This message has been deleted and cannot be viewed again.</p>
      <pre>{message}</pre>
    </div>
  )
}
