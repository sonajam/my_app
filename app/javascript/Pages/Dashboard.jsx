import { router } from '@inertiajs/react'

// Dashboard - shows the logged-in user's sent messages and their current status
export default function Dashboard({ user, messages }) {
  const logout = () => router.delete('/logout')

  const copyLink = (url) => navigator.clipboard.writeText(url)

  return (
    <div>
      <header>
        <h1>Dashboard</h1>
        <span>{user.email}</span>
        <button onClick={logout}>Log Out</button>
      </header>

      <a href="/messages/new">+ New Message</a>

      <table>
        <thead>
          <tr>
            <th>Created</th>
            <th>Expires</th>
            <th>Status</th>
            <th>Viewed At</th>
            <th>Link</th>
          </tr>
        </thead>
        <tbody>
          {messages.map((msg) => (
            <tr key={msg.id}>
              <td>{new Date(msg.created_at).toLocaleString()}</td>
              <td>{new Date(msg.expires_at).toLocaleString()}</td>
              <td>{msg.status}</td>
              <td>{msg.viewed_at ? new Date(msg.viewed_at).toLocaleString() : '—'}</td>
              <td>
                {msg.status === 'active' && (
                  <button onClick={() => copyLink(msg.url)}>Copy Link</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {messages.length === 0 && <p>No messages yet.</p>}
    </div>
  )
}
