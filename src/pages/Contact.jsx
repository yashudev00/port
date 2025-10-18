import { useState } from 'react'
import Section from '../components/Section'

export default function Contact() {
  const [status, setStatus] = useState(null)

  const onSubmit = (e) => {
    e.preventDefault()
    // In production, connect to an API or a service like Formspree / Resend.
    setStatus("Thanks! Your message has been sent.")
    e.currentTarget.reset()
  }

  return (
    <Section id="contact" title="Contact">
      <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
        <input required name="name" placeholder="Your name" className="border border-zinc-300 rounded-xl px-3 py-2 sm:col-span-1" />
        <input required type="email" name="email" placeholder="Your email" className="border border-zinc-300 rounded-xl px-3 py-2 sm:col-span-1" />
        <input name="subject" placeholder="Subject" className="border border-zinc-300 rounded-xl px-3 py-2 sm:col-span-2" />
        <textarea required name="message" placeholder="Your message" rows="5" className="border border-zinc-300 rounded-xl px-3 py-2 sm:col-span-2"></textarea>
        <button type="submit" className="px-4 py-2 rounded-xl bg-zinc-900 text-white sm:col-span-2">Send</button>
        {status && <p className="text-green-700 sm:col-span-2">{status}</p>}
      </form>
    </Section>
  )
}
