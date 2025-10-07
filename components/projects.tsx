const getTechColor = (tech: string) => {
  if (tech.includes("Laravel") || tech.includes("PHP")) return "text-pink-400 bg-pink-500/10 border-pink-500/30"
  if (tech.includes("React") || tech.includes("Vue")) return "text-cyan-400 bg-cyan-500/10 border-cyan-500/30"
  if (tech.includes("MySQL") || tech.includes("SQL")) return "text-green-400 bg-green-500/10 border-green-500/30"
  if (tech.includes("JavaScript")) return "text-yellow-400 bg-yellow-500/10 border-yellow-500/30"
  if (tech.includes("API") || tech.includes("REST") || tech.includes("Webhooks"))
    return "text-purple-400 bg-purple-500/10 border-purple-500/30"
  if (
    tech.includes("Linux") ||
    tech.includes("Apache") ||
    tech.includes("Nginx") ||
    tech.includes("IIS") ||
    tech.includes("CI/CD")
  )
    return "text-orange-400 bg-orange-500/10 border-orange-500/30"
  return "text-cyan-400 bg-cyan-500/10 border-cyan-500/30"
}

const projects = [
  {
    title: "Plataformas ERP / POS",
    description:
      "Desarrollo de sistemas empresariales completos para gestión de inventarios, ventas y recursos. Implementación de módulos de facturación, reportes y control de usuarios.",
    technologies: ["Laravel", "PHP", "MySQL", "Vue.js"],
  },
  {
    title: "Módulos CMS / CRM",
    description:
      "Creación de módulos personalizados para sistemas de gestión de contenido y relaciones con clientes. Integración con APIs de terceros y automatización de procesos.",
    technologies: ["Laravel", "React", "REST APIs"],
  },
  {
    title: "Integración de Pasarelas de Pago",
    description:
      "Implementación de soluciones de pago seguras con Mercado Pago, PayPal y otras plataformas. Manejo de webhooks, validación de transacciones y generación de reportes.",
    technologies: ["PHP", "JavaScript", "Webhooks", "API Integration"],
  },
  {
    title: "Sistemas de Reportes",
    description:
      "Generación automatizada de reportes en múltiples formatos (PDF, Excel, CSV) con datos en tiempo real. Optimización de consultas SQL para grandes volúmenes de información.",
    technologies: ["SQL Server", "MySQL", "PHP", "FPDF", "PHPExcel"],
  },
  {
    title: "Administración de Servidores",
    description:
      "Configuración y mantenimiento de hosting compartido, VPS y servidores dedicados. Implementación de SSL, optimización de rendimiento y configuración de CI/CD.",
    technologies: ["Linux", "Apache", "Nginx", "IIS", "GitLab CI/CD"],
  },
]

export function Projects() {
  return (
    <section id="projects" className="mb-16 scroll-mt-16 lg:mb-24 lg:scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">Proyectos Freelance</h2>
      </div>
      <div>
        <ul className="group/list">
          {projects.map((project, index) => (
            <li key={index} className="mb-12">
              <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-lg transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-gradient-to-br lg:group-hover:from-card/50 lg:group-hover:to-card/30 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(168,85,247,0.2)] lg:group-hover:drop-shadow-lg lg:group-hover:border lg:group-hover:border-purple-500/20" />

                <div className="z-10 sm:col-span-8">
                  <h3 className="font-medium leading-snug text-foreground">
                    <div>
                      <span className="inline-flex items-baseline font-medium leading-tight text-foreground group/link text-base">
                        <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded lg:-inset-x-6 lg:block" />
                        <span>{project.title}</span>
                      </span>
                    </div>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                  <ul className="mt-2 flex flex-wrap gap-2" aria-label="Technologies used">
                    {project.technologies.map((tech) => (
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
        </ul>
      </div>
    </section>
  )
}
