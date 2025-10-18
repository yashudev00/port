import Section from '../components/Section'
import ProjectCard from '../components/ProjectCard'
import placeholder from '../assets/project-placeholder.svg'

const data = [
  {
    title: "DevSecOps Pipeline",
    description: "End‑to‑end CI/CD pipeline with Jenkins, SonarQube, Trivy, and OWASP ZAP integrated for automated security checks.",
    tech: ["Jenkins", "Docker", "Kubernetes"],
    href: "#",
    img: placeholder
  },
  {
    title: "MERN Hostel Management",
    description: "Full‑stack app managing rooms, bookings, and payments with role‑based access control.",
    tech: ["React", "Node.js", "MongoDB"],
    href: "#",
    img: placeholder
  }
]

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((p) => (
          <ProjectCard key={p.title} title={p.title} description={p.description} tech={p.tech} href={p.href} imgSrc={p.img} />
        ))}
      </div>
    </Section>
  )
}
