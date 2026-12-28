import { BookOpen, Target, Flag } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'

const blocks = [
  { icon: BookOpen, title: 'Background', text: 'The Unique Flow began as a rap competition on TikTok. Now it has a home of its own.' },
  { icon: Target, title: 'Purpose', text: 'To give young and old voices a real stage, with fair judging and a clear path to the final.' },
  { icon: Flag, title: 'Mission', text: 'To grow rap talent, build community, and keep every performer visible and respected.' },
]

export default function About() {
  return (
    <div>
      <PageHeader title="About us" subtitle="The story behind The Unique Flow." />
      <div className="max-w-3xl mx-auto px-5 pb-10 space-y-6">
        {blocks.map(({ icon: Icon, title, text }) => (
          <Reveal key={title}>
            <div className="flex gap-5 border-t border-line pt-6">
              <Icon className="text-gold shrink-0 mt-1" />
              <div>
                <h2 className="text-3xl">{title}</h2>
                <p className="text-sand mt-2">{text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
