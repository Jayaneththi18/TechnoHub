import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Signup() {
  const { signup } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [err, setErr] = useState('')
  const nav = useNavigate()

  const submit = e => {
    e.preventDefault(); setErr('')
    try { signup(form); nav('/') } catch (e) { setErr(e.message) }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="card p-8">
        <h1 className="text-2xl font-bold">Create your account</h1>
        <p className="mt-1 text-sm text-slate-500">Join Techno Hub to checkout & track orders</p>
        {err && <div className="mt-4 text-sm text-red-500 bg-red-500/10 rounded-lg p-3">{err}</div>}
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-medium">Full name</label>
            <input required className="input mt-1" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <input required type="email" className="input mt-1" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="text-sm font-medium">Password</label>
            <input required minLength="4" type="password" className="input mt-1" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          </div>
          <button className="btn-primary w-full">Create account</button>
        </form>
        <p className="mt-5 text-sm text-center text-slate-500">
          Already have one? <Link to="/login" className="text-brand font-semibold hover:underline">Login</Link>
        </p>
      </div>
    </div>
  )
}
