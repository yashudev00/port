import Section from '../components/Section'

const groups = [
  { name: "Frontend", items: ["React", "Vite", "HTML", "CSS", "JavaScript"] },
  { name: "Backend", items: ["Java", "REST APIs"] },
  { name: "DevOps", items: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions"] }
]

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid md:grid-cols-2 gap-6">
        {groups.map((g) => (
          <div key={g.name} className="border border-zinc-200 rounded-xl p-4">
            <h3 className="font-semibold">{g.name}</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="px-2 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-sm">{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
