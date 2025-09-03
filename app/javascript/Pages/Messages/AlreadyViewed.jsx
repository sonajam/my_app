// Shown when a message has already been viewed and deleted
// Messages are one-time only, once viewed they are permanently removed
export default function AlreadyViewed() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md text-center">
        <div className="text-4xl mb-3">👁️</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Already Viewed</h1>
        <p className="text-sm text-gray-500 mb-6">This message has already been viewed and was deleted for security reasons.</p>
        <a href="/login" className="text-sm text-blue-600 hover:underline">Go to Login</a>
      </div>
    </div>
  )
}
