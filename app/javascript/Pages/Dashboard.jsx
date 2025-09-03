import { router } from '@inertiajs/react'

// Dashboard shows the logged-in user's sent messages and their current status
export default function Dashboard({ user, messages }) {
  const logout = () => router.delete('/logout')

  const copyLink = (url) => navigator.clipboard.writeText(url)

  const statusStyles = {
    active:  'bg-green-100 text-green-700',
    viewed:  'bg-gray-100 text-gray-600',
    expired: 'bg-red-100 text-red-600',
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">{user.email}</span>
          <button
            onClick={logout}
            className="text-sm text-red-500 hover:text-red-700 transition"
          >
            Log Out
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-700">Your Messages</h2>
          <a
            href="/messages/new"
            className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            + New Message
          </a>
        </div>

        {messages.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center text-gray-400">
            <p className="text-lg">No messages yet.</p>
            <p className="text-sm mt-1">Create a secure message to get started.</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <table className="w-full text-sm text-gray-700">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-6 py-3 font-medium">Created</th>
                  <th className="text-left px-6 py-3 font-medium">Expires</th>
                  <th className="text-left px-6 py-3 font-medium">Status</th>
                  <th className="text-left px-6 py-3 font-medium">Viewed At</th>
                  <th className="text-left px-6 py-3 font-medium">Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {messages.map((msg) => (
                  <tr key={msg.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">{new Date(msg.created_at).toLocaleString()}</td>
                    <td className="px-6 py-4">{new Date(msg.expires_at).toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusStyles[msg.status]}`}>
                        {msg.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">{msg.viewed_at ? new Date(msg.viewed_at).toLocaleString() : '—'}</td>
                    <td className="px-6 py-4">
                      {msg.status === 'active' && (
                        <button
                          onClick={() => copyLink(msg.url)}
                          className="text-blue-600 hover:underline text-sm"
                        >
                          Copy Link
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
