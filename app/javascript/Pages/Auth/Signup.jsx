import { useState } from 'react'
import { router } from '@inertiajs/react'

// Signup page - renders registration form and sends user params to UsersController#create
export default function Signup({ errors = [] }) {
  const [form, setForm] = useState({ email: '', password: '', password_confirmation: '' })

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    router.post('/signup', { user: form })
  }

  return (
    <div>
      <h1>Sign Up</h1>

      {errors.length > 0 && (
        <ul>
          {errors.map((error, i) => <li key={i}>{error}</li>)}
        </ul>
      )}

      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={form.email} onChange={update('email')} required />
        <input type="password" placeholder="Password" value={form.password} onChange={update('password')} required />
        <input type="password" placeholder="Confirm Password" value={form.password_confirmation} onChange={update('password_confirmation')} required />
        <button type="submit">Sign Up</button>
      </form>

      <a href="/login">Already have an account? Log in</a>
    </div>
  )
}
