import { useState } from 'react'
import { router } from '@inertiajs/react'

// Login page - renders login form and sends credentials to SessionsController#create
export default function Login({ error }) {
  const [form, setForm] = useState({ email: '', password: '' })

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    router.post('/login', form)
  }

  return (
    <div>
      <h1>Log In</h1>

      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={form.email} onChange={update('email')} required />
        <input type="password" placeholder="Password" value={form.password} onChange={update('password')} required />
        <button type="submit">Log In</button>
      </form>

      <a href="/signup">Don't have an account? Sign up</a>
    </div>
  )
}
