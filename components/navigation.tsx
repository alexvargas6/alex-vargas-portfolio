"use client"

import { useEffect, useState } from "react"

const sections = [
  { id: "about", label: "Sobre mí" },
  { id: "experience", label: "Experiencia" },
  { id: "skills", label: "Habilidades" },
  { id: "projects", label: "Proyectos" },
  { id: "contact", label: "Contacto" },
]

export function Navigation() {
  const [activeSection, setActiveSection] = useState("")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.5 },
    )

    sections.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav className="hidden lg:block fixed top-1/2 left-12 -translate-y-1/2 z-50">
      <ul className="space-y-4">
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={`group flex items-center gap-4 py-2 transition-all ${
                activeSection === id ? "text-accent" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span
                className={`h-px transition-all ${
                  activeSection === id
                    ? "w-16 bg-accent"
                    : "w-8 bg-muted-foreground group-hover:w-16 group-hover:bg-foreground"
                }`}
              />
              <span className="text-xs font-bold uppercase tracking-widest">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
