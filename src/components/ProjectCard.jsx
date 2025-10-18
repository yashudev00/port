export default function ProjectCard({ title, description, tech = [], href = "#", imgSrc }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="group block border border-zinc-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <img
        src={imgSrc}
        alt={title}
        loading="lazy"
        className="w-full aspect-video object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold group-hover:underline">{title}</h3>
        <p className="text-sm text-zinc-600 mt-1 line-clamp-3">{description}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          {tech.map((t) => (
            <span key={t} className="text-xs px-2 py-1 rounded-full bg-zinc-100 border border-zinc-200">{t}</span>
          ))}
        </div>
      </div>
    </a>
  )
}
