const getTechColor = (tech: string) => {
  if (tech.includes(".NET") || tech.includes("C#")) return "text-purple-400 bg-purple-500/10 border-purple-500/30"
  if (tech.includes("PHP") || tech.includes("Laravel")) return "text-pink-400 bg-pink-500/10 border-pink-500/30"
  if (tech.includes("React") || tech.includes("Vue")) return "text-cyan-400 bg-cyan-500/10 border-cyan-500/30"
  if (tech.includes("SQL") || tech.includes("MySQL")) return "text-green-400 bg-green-500/10 border-green-500/30"
  if (tech.includes("Linux") || tech.includes("IIS") || tech.includes("CI/CD"))
    return "text-orange-400 bg-orange-500/10 border-orange-500/30"
  if (tech.includes("Java")) return "text-red-400 bg-red-500/10 border-red-500/30"
  return "text-cyan-400 bg-cyan-500/10 border-cyan-500/30"
}

const experiences = [
  {
    period: "Feb 2024 — Actualidad",
    title: "Desarrollador Fullstack",
    company: "Royal Holiday",
    description:
      "Migración de aplicaciones heredadas (Kohana + SOAP/WSDL) hacia servicios REST modernos. Desarrollo de soluciones fullstack con .NET Core, PHP, React y Vue.js. Soporte y despliegue de aplicaciones en servidores Linux (Apache/Nginx) e IIS.",
    technologies: [".NET Core", "PHP", "React", "Vue.js", "GitLab CI/CD", "Linux", "IIS"],
  },
  {
    period: "Dic 2022 — Ene 2024",
    title: "Desarrollador de Software",
    company: "CSI Fleet Complete",
    description:
      "Desarrollo de módulos empresariales con C#, .NET y SQL Server. Creación de procedimientos y consultas optimizadas en bases de datos relacionales. Mantenimiento y soporte de plataformas corporativas.",
    technologies: ["C#", ".NET", "SQL Server", "Stored Procedures"],
  },
  {
    period: "May 2022 — Dic 2022",
    title: "Desarrollador Web",
    company: "El Niplito",
    description:
      "Construcción y mantenimiento de aplicaciones con PHP/Laravel. Desarrollo de interfaces dinámicas en HTML, CSS, JS, Bootstrap. Migración de aplicaciones a frameworks modernos.",
    technologies: ["PHP", "Laravel", "JavaScript", "Bootstrap", "MySQL"],
  },
  {
    period: "Abr 2020 — May 2022",
    title: "Desarrollador Web / Java",
    company: "Dunosusa",
    description:
      "Desarrollo de aplicaciones con Java SE/EE y PHP/Laravel. Administración de bases de datos MySQL. Soporte técnico y generación de reportes SQL.",
    technologies: ["Java SE/EE", "PHP", "Laravel", "MySQL"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="mb-16 scroll-mt-16 lg:mb-24 lg:scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">Experiencia</h2>
      </div>
      <div>
        <ol className="group/list">
          {experiences.map((exp, index) => (
            <li key={index} className="mb-12">
              <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-lg transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-gradient-to-br lg:group-hover:from-card/50 lg:group-hover:to-card/30 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(34,211,238,0.2)] lg:group-hover:drop-shadow-lg lg:group-hover:border lg:group-hover:border-cyan-500/20" />

                <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:col-span-2">
                  {exp.period}
                </header>

                <div className="z-10 sm:col-span-6">
                  <h3 className="font-medium leading-snug text-foreground">
                    <div>
                      <span className="inline-flex items-baseline font-medium leading-tight text-foreground group/link text-base">
                        <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded lg:-inset-x-6 lg:block" />
                        <span>
                          {exp.title} · {exp.company}
                        </span>
                      </span>
                    </div>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{exp.description}</p>
                  <ul className="mt-2 flex flex-wrap gap-2" aria-label="Technologies used">
                    {exp.technologies.map((tech) => (
                      <li key={tech}>
                        <div
                          className={`flex items-center rounded-full px-3 py-1 text-xs font-medium leading-5 border transition-all hover:scale-105 ${getTechColor(tech)}`}
                        >
                          {tech}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
