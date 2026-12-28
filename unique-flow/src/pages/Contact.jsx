import { useState } from 'react'
import PageHeader from '../components/PageHeader'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  const field = 'w-full bg-flow-gray border border-flow-yellow/30 focus:border-flow-yellow outline-none rounded-lg px-4 py-2'

  return (
    <div>
      <PageHeader title="Contact us" subtitle="Questions, ideas, collabs" />
      <div className="max-w-xl mx-auto px-4 py-12">
        {sent ? (
          <p className="text-flow-yellow text-center text-lg">Thanks! We will get back to you soon.</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input required placeholder="Your name" className={field} />
            <input required type="email" placeholder="Your email" className={field} />
            <textarea required rows="5" placeholder="Your message" className={field} />
            <button className="w-full bg-flow-yellow text-flow-black font-bold py-3 rounded-lg hover:opacity-90">
              Send message
            </button>
          </form>
        )}
      </div>
    </div>
  )
}