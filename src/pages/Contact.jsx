import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const submit = e => { e.preventDefault(); setSent(true) }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-10">
      <div>
        <h1 className="text-4xl font-bold">Get in touch</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Questions about a product, an order, or a bulk request? We reply within one business day.</p>
        <ul className="mt-8 space-y-3 text-sm">
          <li>📧 support@gearforge.demo</li>
          <li>📞 +1 (555) 010-FORGE</li>
          <li>📍 123 Pixel Street, San Francisco, CA</li>
          <li>🕘 Mon–Fri, 9am–6pm PT</li>
        </ul>
      </div>
      <div className="card p-6">
        {sent ? (
          <div className="text-center py-12">
            <div className="text-5xl">📬</div>
            <h2 className="mt-3 text-xl font-bold">Message sent!</h2>
            <p className="mt-2 text-slate-500">We’ll get back to you soon.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Name</label>
              <input required className="input mt-1" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <input required type="email" className="input mt-1" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div>
              <label className="text-sm font-medium">Message</label>
              <textarea required rows="5" className="input mt-1" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
            </div>
            <button className="btn-primary w-full">Send message</button>
          </form>
        )}
      </div>
    </div>
  )
}
