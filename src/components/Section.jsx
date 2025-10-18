export default function Section({ id, title, children }) {
  return (
    <section id={id} className="container-max py-12">
      <h2 className="text-2xl mb-4">{title}</h2>
      <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
        {children}
      </div>
    </section>
  )
}
