// Encrypts a plaintext message using AES-GCM (256-bit)
// Returns the encrypted data and the key
// Both as URL-safe Base64 strings
// The key is placed in the URL fragment (#) and never sent to the server
export async function encryptMessage(message) {
  const key = window.crypto.getRandomValues(new Uint8Array(32))
  const iv  = window.crypto.getRandomValues(new Uint8Array(12))
  const encoded = new TextEncoder().encode(message)

  const cryptoKey = await importKey(key, 'encrypt')
  const encrypted = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, encoded)

  // Add IV to encrypted data so we can extract it again during decryption
  const combined = new Uint8Array(iv.byteLength + encrypted.byteLength)
  combined.set(iv, 0)
  combined.set(new Uint8Array(encrypted), iv.byteLength)

  return {
    encryptedData: toBase64(combined),
    key: toBase64(key)
  }
}

// Decrypts an AES-GCM encrypted message using the key from the URL fragment.
export async function decryptMessage(encryptedData, keyBase64) {
  const combined = fromBase64(encryptedData)
  const key      = fromBase64(keyBase64)

  // Extract the IV from the first 12 bytes, the rest is the encrypted content
  const iv        = combined.slice(0, 12)
  const encrypted = combined.slice(12)

  const cryptoKey  = await importKey(key, 'decrypt')
  const decrypted  = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, cryptoKey, encrypted)

  return new TextDecoder().decode(decrypted)
}

// Imports a raw key for use with AES-GCM encrypt or decrypt operations
function importKey(rawKey, usage) {
  return window.crypto.subtle.importKey(
    'raw',
    rawKey,
    { name: 'AES-GCM', length: 256 },
    false,
    [usage]
  )
}

// Converts a buffer to a URL-safe Base64 string
// Replaces +, /, = with URL-safe chars
function toBase64(buffer) {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '')
}

// Converts a URL-safe Base64 string back to a Uint8Array buffer
function fromBase64(base64) {
  const binary = atob(base64.replace(/-/g, '+').replace(/_/g, '/'))
  return Uint8Array.from(binary, (c) => c.charCodeAt(0))
}
