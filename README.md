# SecretDrop

A secure, encrypted message sharing application inspired by Privnote and OneTimeSecret. Users can create encrypted messages and share them via a one-time link that self-destructs after being viewed.

## Features

- **End-to-end encryption**: Messages are encrypted in the browser using the Web Crypto API (AES-GCM 256-bit). The server never sees the plaintext.
- **One-time access**: Messages are permanently deleted the moment they are viewed.
- **Auto-expiration**: Messages automatically expire after 24 hours if not viewed.
- **Zero-knowledge architecture**: The decryption key lives in the URL fragment (`#key`) and is never sent to the server.
- **User authentication**: Secure signup and login with bcrypt password hashing.
- **Dashboard**: Authenticated users can track sent messages, copy links, and monitor status.

## Tech Stack

**Frontend**
- React 19 with Inertia.js (SPA-like experience without a separate API)
- Tailwind CSS v4 for styling
- Web Crypto API for client-side AES-GCM encryption
- esbuild for JavaScript bundling

**Backend**
- Ruby on Rails 8.1
- PostgreSQL with JSONB for encrypted message metadata
- has_secure_password (bcrypt) for authentication
- Solid Queue for background job processing

## Architecture Overview

### Message Creation
1. User types a plaintext message in the browser
2. Browser generates a random 256-bit AES key using `crypto.getRandomValues()`
3. Message is encrypted with AES-GCM entirely in the browser (Web Crypto API)
4. Only the encrypted portion is sent to the Rails server and plaintext never leaves the browser
5. Rails saves the encrypted portion to PostgreSQL with a random slug (unique, human-readable, and URL-friendly string used to identify a specific web page or resource, replacing numeric IDs) and 24-hour expiry
6. The encryption key is temporarily stored in `sessionStorage`
7. The Success page builds the shareable URL: `/m/slug#decryptionKey`
8. The key is removed from `sessionStorage` immediately after the URL is constructed

### Message Viewing
1. Recipient clicks the shareable link
2. Browser sends `GET /m/:slug` to the Rails server and the `#key` fragment is never included in the request
3. Rails finds the message by slug, marks it as viewed, and returns the encrypted portion
4. Browser extracts the decryption key from the URL fragment (`window.location.hash`)
5. Message is decrypted locally in the browser using the extracted key
6. Plaintext is displayed to the recipient
7. The key is removed from the URL bar using `window.history.replaceState` so it doesn't persist in browser history

### Why the Key Never Reaches the Server
The `#fragment` portion of a URL is a browser-only concept. It is never included in HTTP requests sent to the server. This is the foundation of the zero-knowledge architecture: the server stores only encrypted data and has no access to the key needed to decrypt it.

## Setup Instructions

### Prerequisites
- Ruby 3.3+
- Node.js 24+
- PostgreSQL 16+

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd my_app
   ```

2. **Install dependencies**
   ```bash
   bundle install
   npm install
   ```

3. **Set up the database**
   ```bash
   rails db:create
   rails db:migrate
   ```

4. **Start the development server**
   ```bash
   bin/dev
   ```

5. **Visit the app**
   ```
   http://localhost:3000
   ```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_HOST` | PostgreSQL host | `localhost` |
| `DB_USERNAME` | PostgreSQL username | `sona` |
| `DB_PASSWORD` | PostgreSQL password | _(empty)_ |
| `DATABASE_URL` | Full connection string (overrides above) | — |

### Running Tests
```bash
bin/rails test
```

### Manual Message Cleanup
```bash
rails messages:cleanup
```

## Design Decisions

### Client-Side Encryption
Messages are encrypted in the browser using the **Web Crypto API** before being sent to the server. The server stores only the encrypted portion and even a compromised database reveals nothing.

**Algorithm chosen: AES-GCM (256-bit)**
- Provides authenticated encryption, detects if data has been tampered with
- Hardware-accelerated in modern browsers
- Industry standard for symmetric encryption
- Simpler than AES-CBC (no need for a separate (HMAC - Hash-based Message Authentication Code))

### Decryption Key in URL Fragment
The decryption key is appended to the shareable URL as a `#fragment`:
```
https://app.com/m/abc123#decryptionKeyHere
```
URL fragments are never sent to the server by the browser. This means the key is only ever in the sender's browser (briefly in `sessionStorage`) and the recipient's browser. The server is never involved in the decryption process.

### One-Time Access
Messages are deleted immediately after the first view, not after a timeout. This is enforced server-side by stamping `viewed_at` before returning the encrypted content. Even if two requests arrive at the same time, only the first gets the content.

### Slug-Based URLs Instead of IDs
Messages are identified by a random 8-character alphanumeric slug (`SecureRandom.alphanumeric(8)`) rather than sequential database IDs. This prevents enumeration attacks where an attacker could iterate through `/m/1`, `/m/2`, etc.

### has_secure_password Over Devise
Authentication is built using Rails' built-in `has_secure_password` rather than the Devise gem. This keeps the codebase simple, transparent, and easy to understand which is important for a security-focused application where you want full visibility into the auth layer.

### Inertia.js
Inertia.js acts as the bridge between Rails and React without requiring a separate JSON API. Rails handles routing, authentication, and data fetching. React handles rendering. This gives the app a full SPA experience while keeping the simplicity of server-side conventions.

### PostgreSQL JSONB for Metadata
`encryption_metadata` is stored as JSONB rather than separate columns. This allows flexible storage of algorithm details (`{ algorithm: "AES-GCM", key_length: 256 }`) without schema changes if the encryption scheme evolves.

## Security Considerations

- **Server never sees plaintext**: zero-knowledge by design
- **Vague auth errors**: login failures return "Invalid email or password" regardless of whether the email exists, preventing user enumeration
- **Slug obscurity**: random slugs prevent message enumeration
- **Key removed from URL bar**: after decryption, `window.history.replaceState` removes the key from the browser address bar and history
- **Modern browsers only**: `allow_browser versions: :modern` blocks outdated browsers that may not support the Web Crypto API
- **One-time access**: messages cannot be read twice even if the link is intercepted after viewing

## Project Structure

```
app/
├── controllers/
│   ├── application_controller.rb   # Auth helpers (current_user, require_login)
│   ├── users_controller.rb         # Signup
│   ├── sessions_controller.rb      # Login / logout
│   ├── dashboard_controller.rb     # Protected dashboard
│   └── messages_controller.rb      # Message create / show / destroy
├── models/
│   ├── user.rb                     # has_secure_password, email validation
│   └── message.rb                  # Slug generation, expiration, status
├── jobs/
│   └── message_cleanup_job.rb      # Deletes expired/viewed messages hourly
└── javascript/
    ├── utils/
    │   └── crypto.js               # AES-GCM encrypt/decrypt utilities
    └── Pages/
        ├── Auth/
        │   ├── Login.jsx
        │   └── Signup.jsx
        ├── Dashboard.jsx
        └── Messages/
            ├── Create.jsx          # Encrypts message, sends blob to server
            ├── Success.jsx         # Builds shareable URL with #key fragment
            ├── View.jsx            # Decrypts message using #key from URL
            ├── Expired.jsx
            └── AlreadyViewed.jsx
```
## Future Improvements

- Configurable expiration times (1h, 6h, 24h, 7d)
- Optional password protection on top of the encryption key
- Email notification when a message is viewed
- Message delivery confirmation
- File attachment support