const skillCategories = [
  {
    category: "Backend",
    skills: ["PHP/Laravel", "C#/.NET Core", "Java SE/EE", "Node.js"],
    color: "cyan",
  },
  {
    category: "Frontend",
    skills: ["React", "Vue.js", "Angular", "Zustand", "Tailwind CSS", "Bootstrap", "CoreUI"],
    color: "purple",
  },
  {
    category: "Bases de Datos",
    skills: ["MySQL", "SQL Server", "Stored Procedures", "Query Optimization"],
    color: "green",
  },
  {
    category: "DevOps / Infraestructura",
    skills: [
      "CI/CD (GitLab, GitHub Actions)",
      "Linux (Apache/Nginx)",
      "Windows Server (IIS)",
      "Docker",
      "VPS Management",
    ],
    color: "orange",
  },
  {
    category: "Especialidades",
    skills: [
      "Migración de Sistemas Heredados",
      "Arquitecturas REST",
      "ERP/CRM/CMS",
      "Integración de APIs",
      "Pasarelas de Pago",
    ],
    color: "pink",
  },
]

const colorVariants = {
  cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(34,211,238,0.3)]",
  purple:
    "bg-purple-500/10 text-purple-400 border-purple-500/30 hover:bg-purple-500/20 hover:border-purple-500/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]",
  green:
    "bg-green-500/10 text-green-400 border-green-500/30 hover:bg-green-500/20 hover:border-green-500/50 hover:shadow-[0_0_15px_rgba(34,197,94,0.3)]",
  orange:
    "bg-orange-500/10 text-orange-400 border-orange-500/30 hover:bg-orange-500/20 hover:border-orange-500/50 hover:shadow-[0_0_15px_rgba(251,146,60,0.3)]",
  pink: "bg-pink-500/10 text-pink-400 border-pink-500/30 hover:bg-pink-500/20 hover:border-pink-500/50 hover:shadow-[0_0_15px_rgba(236,72,153,0.3)]",
}

export function Skills() {
  return (
    <section id="skills" className="mb-16 scroll-mt-16 lg:mb-24 lg:scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">Habilidades</h2>
      </div>
      <div className="space-y-8">
        {skillCategories.map((category) => (
          <div key={category.category}>
            <h3 className="mb-3 text-sm font-semibold text-foreground">{category.category}</h3>
            <ul className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li key={skill}>
                  <div
                    className={`flex items-center rounded-full px-3 py-1 text-xs font-medium leading-5 border transition-all ${colorVariants[category.color as keyof typeof colorVariants]}`}
                  >
                    {skill}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
