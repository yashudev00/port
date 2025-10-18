import Section from '../components/Section'

export default function Resume() {
  return (
    <Section id="resume" title="Resume">
      <p className="mb-4">Download or view my latest resume below.</p>
      <div className="aspect-[3/4] w-full border border-zinc-200 rounded-xl overflow-hidden">
        <iframe title="Resume" src="/YashuResume.pdf" className="w-full h-full" />
      </div>
    </Section>
  )
}
