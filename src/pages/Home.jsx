import Section from '../components/Section'


export default function Home() {
  return (
    <>
      <div className="bg-gradient-to-b from-white to-zinc-50 border-b border-zinc-200">
        <div className="container-max py-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Hi, I’m  Yashu V D</h1>
            <p className="mt-4 text-lg text-zinc-700">Full‑stack developer specializing in Java, SQL. I craft performant, accessible web apps and love turning ideas into polished products.</p>
            <div className="mt-6 flex gap-3">
              <a href="/resume" className="px-4 py-2 rounded-xl bg-zinc-900 text-white text-sm">View Resume</a>
              <a href="/contact" className="px-4 py-2 rounded-xl border border-zinc-300 text-sm">Contact Me</a>
            </div>
          </div>
          <img src="/yashu.jpg" alt="Profile" className="w-full max-w-md mx-auto rounded-2xl border border-zinc-200 shadow-sm" loading="eager"/>
        </div>
      </div>

      <Section id="about" title="About Me">
        <p>
          I’m a software engineer with a passion for building robust, secure, and user‑friendly applications. My toolkit inncludes JAVA, SQL, React. I value clean code, thoughtful UX, and measurable impact.
        </p>
      </Section>
    </>
  )
}
