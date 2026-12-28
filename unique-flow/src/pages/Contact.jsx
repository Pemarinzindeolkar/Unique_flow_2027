import { useState } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'
import PageHeader from '../components/PageHeader'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const handleSubmit = (e) => { e.preventDefault(); setSent(true) }
  const field = 'w-full bg-ink-soft border border-line focus:border-gold outline-none rounded-lg px-4 py-3'

  return (
    <div>
      <PageHeader title="Contact us" subtitle="Questions, ideas or collaborations. Write to us." />
      <div className="max-w-xl mx-auto px-5 pb-10">
        {sent ? (
          <div className="flex items-center gap-3 border border-gold/50 rounded-lg p-6">
            <CheckCircle2 className="text-gold" />
            <p>Thanks. We will get back to you soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input required placeholder="Your name" className={field} />
            <input required type="email" placeholder="Your email" className={field} />
            <textarea required rows="5" placeholder="Your message" className={field} />
            <button className="flex items-center justify-center gap-2 w-full bg-cream text-ink font-medium py-3 rounded-full hover:bg-butter transition-colors">
              <Send size={18} /> Send message
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
