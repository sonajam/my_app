// Shown when a message link has expired or the slug does not exist
// Both cases render this page to avoid leaking whether a slug ever existed
export default function Expired() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md text-center">
        <div className="text-4xl mb-3">⏰</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Link Expired</h1>
        <p className="text-sm text-gray-500 mb-6">This link has expired or does not exist.</p>
        <a href="/login" className="text-sm text-blue-600 hover:underline">Go to Login</a>
      </div>
    </div>
  )
}
