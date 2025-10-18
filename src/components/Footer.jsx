export default function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-200">
      <div className="container-max py-6 text-sm text-zinc-500">
        © <span id="year">{new Date().getFullYear()}</span> Your Name — All rights reserved.
      </div>
    </footer>
  )
}
