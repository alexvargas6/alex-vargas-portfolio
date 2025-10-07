import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react"

export function Hero() {
  return (
    <div>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl gradient-text">Manuel Vargas</h1>
      <h2 className="mt-3 text-lg font-medium tracking-tight sm:text-xl bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
        Desarrollador de Software Fullstack
      </h2>
      <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">
        Construyendo, migrando y soportando plataformas web con más de 5 años de experiencia.
      </p>

      {/* Contact Info */}
      <div className="mt-8 space-y-3 text-sm text-muted-foreground">
        <div className="flex items-center gap-3">
          <MapPin className="h-4 w-4 text-cyan-400" />
          <span>Mérida, Yucatán</span>
        </div>
        <div className="flex items-center gap-3">
          <Mail className="h-4 w-4 text-purple-400" />
          <a href="mailto:alxdeosandrock@gmail.com" className="hover:text-cyan-400 transition-colors">
            alxdeosandrock@gmail.com
          </a>
        </div>
        <div className="flex items-center gap-3">
          <Phone className="h-4 w-4 text-pink-400" />
          <a href="tel:+529995834077" className="hover:text-cyan-400 transition-colors">
            999 583 4077
          </a>
        </div>
      </div>

      {/* Social Links */}
      <div className="mt-8 flex items-center gap-5">
        <a
          href="https://github.com/alexvargas6/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-cyan-400 transition-all hover:scale-110"
          aria-label="GitHub"
        >
          <Github className="h-6 w-6" />
        </a>
        <a
          href="https://www.linkedin.com/in/manuel-alejandro-vargas-749047212"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-purple-400 transition-all hover:scale-110"
          aria-label="LinkedIn"
        >
          <Linkedin className="h-6 w-6" />
        </a>
      </div>
    </div>
  )
}
